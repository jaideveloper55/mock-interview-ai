"use client";
import { use, useEffect, useState } from "react";
import InterviewChat from "@/components/InterviewChat";

export default function Interview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Unwrap the params Promise using React.use()
  const { id } = use(params);

  const [interview, setInterview] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/interviews/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setInterview(data.interview);
      });
  }, [id]);

  if (!interview) return <p className="p-6">Loading interview...</p>;

  return (
    <div className="p-6">
      <InterviewChat questions={interview.questions} interviewId={id} />
    </div>
  );
}
