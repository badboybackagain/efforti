"use client";
import GradientCtaButton from "../../components/GradientCtaButton";
import { useEffect, useMemo, useRef, useState } from "react";

const FeatureSection2 = () => {
  const statPointers = useMemo(
    () => [
      {
        delay: 0.3,
        text: "Time Saved For Managers",
        value: 30,
        icon: (
          <svg
            width="14px"
            height="14px"
            viewBox="0 0 24 24"
            className="ml-3 mt-1 border rounded-full px-[1px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.684 4.042A1.029 1.029 0 0 1 22 5.03l-.001 5.712a1.03 1.03 0 0 1-1.647.823L18.71 10.33l-4.18 5.568a1.647 1.647 0 0 1-2.155.428l-.15-.1-3.337-2.507-4.418 5.885c-.42.56-1.185.707-1.777.368l-.144-.095a1.372 1.372 0 0 1-.368-1.776l.095-.144 5.077-6.762a1.646 1.646 0 0 1 2.156-.428l.149.1 3.336 2.506 3.522-4.69-1.647-1.237a1.03 1.03 0 0 1 .194-1.76l.137-.05 5.485-1.595-.001.001z"
              fill="#000000"
            />
          </svg>
        ),
      },
      {
        delay: 0.3,
        text: "Fewer Delays",
        value: 25,
        icon: (
          <svg
            width="14px"
            height="14px"
            viewBox="0 0 24 24"
            className="ml-3 mt-1 border rounded-full px-[1px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.684 4.042A1.029 1.029 0 0 1 22 5.03l-.001 5.712a1.03 1.03 0 0 1-1.647.823L18.71 10.33l-4.18 5.568a1.647 1.647 0 0 1-2.155.428l-.15-.1-3.337-2.507-4.418 5.885c-.42.56-1.185.707-1.777.368l-.144-.095a1.372 1.372 0 0 1-.368-1.776l.095-.144 5.077-6.762a1.646 1.646 0 0 1 2.156-.428l.149.1 3.336 2.506 3.522-4.69-1.647-1.237a1.03 1.03 0 0 1 .194-1.76l.137-.05 5.485-1.595-.001.001z"
              fill="#000000"
            />
          </svg>
        ),
      },
      {
        delay: 0.3,
        text: "Faster Delivery Cycles",
        value: 40,
        icon: (
          <svg
            width="14px"
            height="14px"
            viewBox="0 0 24 24"
            className="ml-3 mt-1 border rounded-full px-[1px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.684 4.042A1.029 1.029 0 0 1 22 5.03l-.001 5.712a1.03 1.03 0 0 1-1.647.823L18.71 10.33l-4.18 5.568a1.647 1.647 0 0 1-2.155.428l-.15-.1-3.337-2.507-4.418 5.885c-.42.56-1.185.707-1.777.368l-.144-.095a1.372 1.372 0 0 1-.368-1.776l.095-.144 5.077-6.762a1.646 1.646 0 0 1 2.156-.428l.149.1 3.336 2.506 3.522-4.69-1.647-1.237a1.03 1.03 0 0 1 .194-1.76l.137-.05 5.485-1.595-.001.001z"
              fill="#000000"
            />
          </svg>
        ),
      },
      {
        delay: 0.3,
        text: "Stronger Alignment",
        value: 20,
        icon: (
          <svg
            width="14px"
            height="14px"
            viewBox="0 0 24 24"
            className="ml-3 mt-1 border rounded-full px-[1px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.684 4.042A1.029 1.029 0 0 1 22 5.03l-.001 5.712a1.03 1.03 0 0 1-1.647.823L18.71 10.33l-4.18 5.568a1.647 1.647 0 0 1-2.155.428l-.15-.1-3.337-2.507-4.418 5.885c-.42.56-1.185.707-1.777.368l-.144-.095a1.372 1.372 0 0 1-.368-1.776l.095-.144 5.077-6.762a1.646 1.646 0 0 1 2.156-.428l.149.1 3.336 2.506 3.522-4.69-1.647-1.237a1.03 1.03 0 0 1 .194-1.76l.137-.05 5.485-1.595-.001.001z"
              fill="#000000"
            />
          </svg>
        ),
      },
    ],
    [],
  );

  const statsRef = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);
  const [displayValues, setDisplayValues] = useState(statPointers.map(() => 0));
  const [activeRipple, setActiveRipple] = useState(0);

  useEffect(() => {
    const targets = statPointers.map((item) => item.value);

    const animateValues = () => {
      const duration = 1200;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const next = targets.map((val) => Math.floor(val * progress));
        setDisplayValues(next);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplayValues(targets);
        }
      };

      requestAnimationFrame(step);
    };

    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateValues();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [setDisplayValues, statPointers]);

  useEffect(() => {
    if (statPointers.length === 0) return;
    const id = setInterval(() => {
      setActiveRipple((prev) => (prev + 1) % statPointers.length);
    }, 5000);
    return () => clearInterval(id);
  }, [statPointers.length]);

  return (
    <>
      {/* <!-- =========================
      Feature section
      ===========================--> */}
      <style jsx global>{`
        .ripple-circle {
          position: absolute;
          height: 1.5rem;
          width: 1.5rem;
          border-radius: 9999px;
          background: rgba(59, 130, 246, 0.3);
          animation: ripple-bubble 2.8s ease-out infinite;
        }
        .ripple-circle:nth-child(1) {
          animation-delay: 0s;
        }
        .ripple-circle:nth-child(2) {
          animation-delay: 0.9s;
        }
        @keyframes ripple-bubble {
          0% {
            transform: scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
};

export default FeatureSection2;
