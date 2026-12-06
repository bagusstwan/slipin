import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

/* Nilai warna mencerminkan token desain di tokens.css karena ImageResponse tidak membaca variabel CSS. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#111c33",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 112,
          height: 112,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 6,
            width: 72,
            height: 96,
            borderRadius: 16,
            backgroundColor: "#faf9f7",
            border: "4px solid #faf9f7",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 16,
            gap: 10,
          }}
        >
          <div
            style={{
              width: 34,
              height: 6,
              borderRadius: 4,
              backgroundColor: "#111c33",
            }}
          />
          <div
            style={{
              width: 24,
              height: 6,
              borderRadius: 4,
              backgroundColor: "#111c33",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            right: 8,
            bottom: 6,
            width: 48,
            height: 68,
            borderRadius: 14,
            backgroundColor: "#f6f1e7",
            border: "5px solid #c9a45e",
            display: "flex",
          }}
        />
      </div>
    </div>,
    {
      ...size,
    }
  );
}
