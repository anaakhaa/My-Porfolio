import React, { useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, ShieldCheck, ExternalLink, Download } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import {
  buildVCardPayload,
  downloadVCard,
  getHostedVCardUrl,
  HOSTED_VCF_PATH,
} from '../utils/vcard';
import { studioAudio } from '../utils/studioAudio';

interface VCardQrCardProps {
  personalInfo: PersonalInfo;
}

type QrMode = 'vcf-link' | 'offline-vcard';

export const VCardQrCard: React.FC<VCardQrCardProps> = ({ personalInfo }) => {
  const [qrMode, setQrMode] = useState<QrMode>('vcf-link');

  const hostedUrl = getHostedVCardUrl();

  const payload = useMemo(() => {
    if (qrMode === 'vcf-link') {
      return hostedUrl;
    }
    return buildVCardPayload(personalInfo, { compact: true });
  }, [qrMode, hostedUrl, personalInfo]);

  const qrMatrix = useMemo(() => {
    const generated = QRCode.create(payload, { errorCorrectionLevel: 'M' });
    const size = generated.modules.size;
    const data = generated.modules.data;
    const paths: string[] = [];

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (data[y * size + x]) {
          paths.push(`M${x},${y}h1v1h-1z`);
        }
      }
    }

    return {
      size,
      d: paths.join(''),
    };
  }, [payload]);

  return (
    <div className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#2563EB] dark:text-[#3B82F6]">
            <QrCode className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#111317] dark:text-[#F8F9FA]">
              Scan to Save Contact
            </h4>
            <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
              Instant mobile vCard QR for events &amp; print
            </p>
          </div>
        </div>

        <div className="inline-flex items-center p-0.5 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730]">
          <button
            type="button"
            onClick={() => {
              studioAudio.playTick();
              setQrMode('vcf-link');
            }}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-colors whitespace-nowrap ${
              qrMode === 'vcf-link'
                ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
            }`}
          >
            .vcf Link
          </button>
          <button
            type="button"
            onClick={() => {
              studioAudio.playTick();
              setQrMode('offline-vcard');
            }}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-colors whitespace-nowrap ${
              qrMode === 'offline-vcard'
                ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
            }`}
          >
            Offline QR
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="p-2.5 rounded-xl bg-white border border-[#E5E7EB] shadow-sm flex-shrink-0">
          <svg
            viewBox={`-2 -2 ${qrMatrix.size + 4} ${qrMatrix.size + 4}`}
            className="w-28 h-28 sm:w-28 sm:h-28 block"
            role="img"
            aria-label={`QR code to save ${personalInfo.name}'s vCard contact`}
          >
            <rect
              x={-2}
              y={-2}
              width={qrMatrix.size + 4}
              height={qrMatrix.size + 4}
              fill="#ffffff"
            />
            <path d={qrMatrix.d} fill="#111317" />
          </svg>
        </div>

        <div className="space-y-2 text-center sm:text-left min-w-0 flex-1">
          <p className="text-xs text-[#525866] dark:text-[#A1A8B3] leading-relaxed">
            {qrMode === 'vcf-link'
              ? 'Point your phone camera at this QR code to open the hosted .vcf card and add Anakha R. straight to Contacts.'
              : 'Encodes Anakha R.’s contact card directly in the QR matrix so smartphones import it even without internet access.'}
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5">
            <a
              href={HOSTED_VCF_PATH}
              download="Anakha_R_Contact.vcf"
              onClick={(e) => {
                e.preventDefault();
                studioAudio.playPop();
                downloadVCard(personalInfo);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#2563EB] dark:text-[#3B82F6] hover:underline"
            >
              <Download className="w-3 h-3" />
              <span>anakha-r.vcf</span>
            </a>
            <span className="text-[#E5E7EB] dark:text-[#222730]" aria-hidden="true">
              ·
            </span>
            <a
              href={HOSTED_VCF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors"
            >
              <span>Direct File</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#22C55E] flex-shrink-0" />
            <span>Public professional info only · No home address</span>
          </div>
        </div>
      </div>
    </div>
  );
};
