"use client";

import { useState, useEffect } from "react";
import { isServiceEnded } from "@/lib/utils";
import { SERVICE_END_DATE } from "@/lib/constants";

export default function ServiceEndBanner() {
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    setEnded(isServiceEnded());
  }, []);

  if (!ended) return null;

  return (
    <div className="bg-red-600 text-white text-center px-4 py-3 text-sm">
      <p className="font-medium">
        이 서비스는 {SERVICE_END_DATE} 부로 종료되었습니다.
      </p>
      <p className="text-xs mt-0.5 opacity-90">
        표시된 정보는 최신이 아닐 수 있습니다. 최종 후보자 정보는
        중앙선거관리위원회를 참고하세요.
      </p>
    </div>
  );
}
