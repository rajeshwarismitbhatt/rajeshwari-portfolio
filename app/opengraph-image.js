import { ImageResponse } from "next/og";

export const alt =
  "Rajeshwari Ranjeet Dhavale — SAP Datasphere Analyst. Building intelligent data experiences with SAP Datasphere.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #05060e 0%, #090c1c 48%, #0c1024 100%)",
          position: "relative",
          overflow: "hidden",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-120px",
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background: "rgba(139,92,246,0.22)",
            filter: "blur(120px)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-220px",
            left: "-80px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background: "rgba(34,211,238,0.13)",
            filter: "blur(120px)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #8b5cf6, #6366f1 55%, #22d3ee)",
                color: "#ffffff",
                fontSize: "21px",
                fontWeight: 700,
                letterSpacing: "-1px",
              }}
            >
              RD
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#f8fafc", fontSize: "19px", fontWeight: 600 }}>
                Rajeshwari Ranjeet Dhavale
              </span>
              <span
                style={{
                  color: "#67e8f9",
                  fontSize: "12px",
                  letterSpacing: "3px",
                  marginTop: "5px",
                }}
              >
                SAP DATASPHERE ANALYST
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "9999px",
              padding: "9px 16px",
              color: "#94a3b8",
              fontSize: "13px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "9999px",
                background: "#34d399",
                display: "flex",
              }}
            />
            Mumbai, India
          </div>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", position: "relative" }}
        >
          <span
            style={{
              color: "#64748b",
              fontSize: "12px",
              letterSpacing: "4px",
              marginBottom: "22px",
            }}
          >
            DATA MODELING · INTEGRATION · ANALYTICS
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#f8fafc",
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-2.4px",
              maxWidth: "950px",
            }}
          >
            <span>Building intelligent data</span>
            <span>
              experiences with{" "}
              <span style={{ color: "#67e8f9" }}>SAP Datasphere.</span>
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            position: "relative",
          }}
        >
          <span style={{ color: "#94a3b8", fontSize: "15px" }}>
            SAP Datasphere Analyst at Capgemini
          </span>
          <span style={{ color: "#64748b", fontSize: "14px" }}>
            Governed data · Analytics-ready models · Reliable delivery
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
