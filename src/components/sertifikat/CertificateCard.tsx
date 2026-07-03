import React from "react";
import { IconQrCode, IconCheckCircle, IconLink } from "@/components/icons";
import type { Sertifikat } from "@/lib/dummy-data";

interface CertificateCardProps {
  sertifikat: Sertifikat;
}

export function CertificateCard({ sertifikat }: CertificateCardProps) {
  return (
    <div
      className="card card-elevated overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0E2B49 0%, #1750B0 40%, #53ACBB 100%)",
        border: "none",
        color: "#fff",
      }}
    >
      {/* Decorative top border */}
      <div
        className="h-2"
        style={{
          background: "linear-gradient(90deg, #F7E2BD 0%, #F6DB2C 50%, #F7E2BD 100%)",
        }}
      />

      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="text-center space-y-1">
          <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-body)" }}>
            Sertifikat Penyelesaian
          </p>
          <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "#fff" }}>
            BIJAK
          </h2>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            Bina Ilmu untuk Jiwa Anak yang Berkarakter
          </p>
        </div>

        {/* Divider */}
        <div className="h-px" style={{ background: "rgba(255,255,255,0.15)" }} />

        {/* Certificate info */}
        <div className="text-center space-y-2">
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
            Diberikan kepada
          </p>
          <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)", color: "#F7E2BD" }}>
            {sertifikat.namaAnak}
          </h3>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
            Telah menyelesaikan program
          </p>
          <p className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
            {sertifikat.jenjang}
          </p>
        </div>

        {/* Details */}
        <div className="flex justify-between text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
          <div>
            <p>Tanggal</p>
            <p className="font-semibold text-white">{sertifikat.tanggalTerbit}</p>
          </div>
          <div className="text-right">
            <p>Lembaga</p>
            <p className="font-semibold text-white">{sertifikat.namaLPKA}</p>
          </div>
        </div>

        {/* Blockchain badge */}
        <div className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
          <IconLink size={14} color="#61E2BD" />
          <span className="text-xs font-semibold" style={{ color: "#61E2BD" }}>
            Terverifikasi Blockchain
          </span>
          <IconCheckCircle size={14} color="#61E2BD" />
        </div>

        {/* QR + Hash */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Hash Transaksi</p>
            <p className="text-sm font-mono" style={{ color: "rgba(255,255,255,0.8)" }}>{sertifikat.hashBlockchain}</p>
          </div>
          {/* QR code placeholder */}
          <div
            className="w-16 h-16 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
          >
            <IconQrCode size={32} color="rgba(255,255,255,0.7)" />
          </div>
        </div>
      </div>

      {/* Decorative bottom border */}
      <div
        className="h-2"
        style={{
          background: "linear-gradient(90deg, #F7E2BD 0%, #F6DB2C 50%, #F7E2BD 100%)",
        }}
      />
    </div>
  );
}
