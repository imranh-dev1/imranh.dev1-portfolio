"use client";

import { useEffect, useState } from "react";
import { useIsFetching } from "@tanstack/react-query";
import PortfolioLoader from "./portfolio-loader";

export default function PortfolioLoaderWrapper() {
  const isFetching = useIsFetching();
  const [seenFetching, setSeenFetching] = useState(false);
  const [dataReady, setDataReady] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (isFetching > 0) setSeenFetching(true);
  }, [isFetching]);

  useEffect(() => {
    // Data is ready when initial fetches have completed.
    if (seenFetching && isFetching === 0) setDataReady(true);
  }, [seenFetching, isFetching]);

  useEffect(() => {
    // Fallback: don't block forever if there are no queries / a request hangs.
    const t = setTimeout(() => setDataReady(true), 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Also treat "no queries started" as ready after a brief moment.
    const t = setTimeout(() => {
      if (!seenFetching && isFetching === 0) setDataReady(true);
    }, 800);
    return () => clearTimeout(t);
  }, [seenFetching, isFetching]);

  useEffect(() => {
    if (animationDone && dataReady) setShow(false);
  }, [animationDone, dataReady]);

  if (!show) return null;

  return <PortfolioLoader onComplete={() => setAnimationDone(true)} />;
}
