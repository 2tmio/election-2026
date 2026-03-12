#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
LOG_DIR="$SCRIPT_DIR/logs"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
LOG_FILE="$LOG_DIR/pipeline-$TIMESTAMP.log"

# Ensure log directory exists
mkdir -p "$LOG_DIR"

echo "=== Election 2026 Data Pipeline ===" | tee "$LOG_FILE"
echo "Started: $(date)" | tee -a "$LOG_FILE"
echo "Project: $PROJECT_DIR" | tee -a "$LOG_FILE"
echo "" | tee -a "$LOG_FILE"

cd "$PROJECT_DIR"

# Clean tmp directory
rm -rf "$SCRIPT_DIR/tmp"
mkdir -p "$SCRIPT_DIR/tmp"

# Run Claude Code with the pipeline prompt
claude -p "$(cat "$SCRIPT_DIR/PROMPT.md")" \
  --allowedTools "Read,Write,Bash(tsx *),Bash(node *),Bash(curl *)" \
  --max-turns 30 \
  2>&1 | tee -a "$LOG_FILE"

EXIT_CODE=${PIPESTATUS[0]}

echo "" | tee -a "$LOG_FILE"
echo "Finished: $(date)" | tee -a "$LOG_FILE"
echo "Exit code: $EXIT_CODE" | tee -a "$LOG_FILE"

# Clean old logs (keep 7 days)
find "$LOG_DIR" -name "pipeline-*.log" -mtime +7 -delete 2>/dev/null || true

# Clean tmp directory
rm -rf "$SCRIPT_DIR/tmp"

exit $EXIT_CODE
