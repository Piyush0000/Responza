"use client";

import { useEffect, useState } from "react";
import StarryPlanesShaders from "@/components/ui/StarryPlanesShaders";

export default function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 800);
    const hideTimer = setTimeout(() => setLoading(false), 1100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <>
      {loading && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#0a0a0a",
            transition: "opacity 0.5s ease",
            opacity: fadeOut ? 0 : 1,
            pointerEvents: fadeOut ? "none" : "all",
          }}
        >
          {/* Full screen starry shader */}
          <div style={{ position: "absolute", inset: 0 }}>
            <StarryPlanesShaders speed={1.2} planeDist={0.5} furthest={16} fadeFrom={8} />
          </div>

          {/* Logo overlay */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              textAlign: "center",
              animation: "fadeInUp 0.6s ease-out",
            }}
          >
            <div
              style={{
                fontSize: "64px",
                fontWeight: 900,
                letterSpacing: "-0.06em",
                color: "#ffffff",
                marginBottom: "12px",
                textShadow: "0 0 60px rgba(108,92,231,0.8)",
              }}
            >
              Responza
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: "16px",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Loading research platform...
            </div>
            {/* Animated loading bar */}
            <div
              style={{
                marginTop: "32px",
                width: "200px",
                height: "3px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "99px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, #6C5CE7, #00D1B2)",
                  borderRadius: "99px",
                  animation: "loadBar 0.8s ease-out forwards",
                }}
              />
            </div>
          </div>
        </div>
      )}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.6s ease' }}>
        {children}
      </div>
      <style>{`
        @keyframes loadBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
