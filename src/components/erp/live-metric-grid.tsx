"use client";

import { useEffect, useState } from "react";
import { MetricGrid } from "@/components/erp/primitives";
import { type Metric } from "@/components/transport-erp-data";

export function LiveMetricGrid({ collectionId }: { collectionId: string }) {
  const [metrics, setMetrics] = useState<Metric[]>([]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      const response = await fetch(`/api/summary/${collectionId}`, { cache: "no-store" });
      if (!response.ok) {
        if (isMounted) {
          setMetrics([]);
        }
        return;
      }

      const data = (await response.json()) as { metrics?: Metric[] };
      if (isMounted) {
        setMetrics(data.metrics ?? []);
      }
    };

    void load();

    return () => {
      isMounted = false;
    };
  }, [collectionId]);

  if (!metrics.length) {
    return null;
  }

  return <MetricGrid metrics={metrics} />;
}