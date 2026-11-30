import React, { useState } from 'react';
import { Award, Download, Eye, FileText, Plus, Trash2, Upload, X } from 'lucide-react';
import type { CertificateAsset } from '../../types/portfolio';
import { usePortfolio } from '../../context/PortfolioContext';

interface CertificateViewerModalProps {
  certificate: CertificateAsset | null;
  onClose: () => void;
}

export const CertificateViewerModal: React.FC<CertificateViewerModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  const isPdf = certificate.mimeType === 'application/pdf' || certificate.fileDataUrl.startsWith('data:application/pdf');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate Preview: ${certificate.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="holo-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-borderglow/20 pb-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-lavender">
              {certificate.domain} Credential
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-stardust">{certificate.title}</h3>
            <p className="text-sm text-muted">
              {certificate.issuer} • {certificate.issueDate}
              {certificate.credentialCode ? ` • ID: ${certificate.credentialCode}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl border border-borderglow/30 p-2 text-muted hover:text-stardust"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-borderglow/25 bg-space/80">
          {isPdf ? (
            <iframe
              title={certificate.title}
              src={certificate.fileDataUrl}
              className="h-[460px] w-full"
            />
          ) : (
            <img
              src={certificate.fileDataUrl}
              alt={certificate.title}
              className="max-h-[480px] w-full object-contain"
            />
          )}
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <a
            href={certificate.fileDataUrl}
            download={`${certificate.title.replace(/\s+/g, '_')}.${isPdf ? 'pdf' : 'png'}`}
            className="btn-primary-cosmic text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Download Credential</span>
          </a>
        </div>
      </div>
    </div>
  );
};

interface CertificateVaultSectionProps {
  filterDomain?: 'Achievement' | 'Education';
}

export const CertificateVaultSection: React.FC<CertificateVaultSectionProps> = ({ filterDomain }) => {
  const { data, addCertificate, deleteCertificate } = usePortfolio();
  const [selectedCert, setSelectedCert] = useState<CertificateAsset | null>(null);
  const [showUploader, setShowUploader] = useState(false);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('2026');
  const [domain, setDomain] = useState<CertificateAsset['domain']>(filterDomain || 'Achievement');
  const [credentialCode, setCredentialCode] = useState('');
  const [fileDataUrl, setFileDataUrl] = useState('');
  const [mimeType, setMimeType] = useState('');
  const [uploadError, setUploadError] = useState('');

  const filtered = filterDomain
    ? data.certificates.filter((c) =>
        filterDomain === 'Education' ? c.domain === 'Education' || c.domain === 'AI/ML' : true
      )
    : data.certificates;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Please choose an image or PDF under 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFileDataUrl(String(reader.result || ''));
      setMimeType(file.type || 'image/png');
    };
    reader.readAsDataURL(file);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim() || !fileDataUrl) {
      setUploadError('Please provide title, issuer, and upload an image or PDF certificate.');
      return;
    }
    await addCertificate({
      id: `cert-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      issueDate: issueDate.trim() || '2026',
      domain,
      credentialCode: credentialCode.trim() || undefined,
      fileDataUrl,
      mimeType,
    });
    setTitle('');
    setIssuer('');
    setCredentialCode('');
    setFileDataUrl('');
    setShowUploader(false);
  };

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-lavender">
            Verified Credential Vault
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-stardust">
            Certificates &amp; Document Previews
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowUploader((s) => !s)}
          className="btn-secondary-cosmic text-sm"
        >
          <Plus className="h-4 w-4 text-lavender" />
          <span>{showUploader ? 'Cancel Upload' : 'Upload Certificate'}</span>
        </button>
      </div>

      {showUploader && (
        <form onSubmit={handleUploadSubmit} className="holo-panel mt-5 rounded-2xl p-6">
          <h3 className="font-display text-lg font-semibold text-stardust">Add New Certificate</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-muted">Certificate Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., AWS Machine Learning Specialty"
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/70 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted">Issuing Organization *</label>
              <input
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g., Stanford Online / Cloud Security Alliance"
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/70 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted">Issue Date</label>
              <input
                type="text"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                placeholder="May 2026"
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/70 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted">Domain</label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as CertificateAsset['domain'])}
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/70 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              >
                <option value="Achievement">Achievement</option>
                <option value="Education">Education</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted">Credential Code (Optional)</label>
              <input
                type="text"
                value={credentialCode}
                onChange={(e) => setCredentialCode(e.target.value)}
                placeholder="e.g., CRED-8841"
                className="mt-1 w-full rounded-xl border border-borderglow/30 bg-space/70 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted">Certificate Image or PDF *</label>
              <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-lavender/45 bg-space/50 px-4 py-2.5 text-sm text-stardust hover:bg-lavender/10">
                <Upload className="h-4 w-4 text-lavender" />
                <span>{fileDataUrl ? 'File Ready ✓ (Click to replace)' : 'Select PNG, JPG, SVG, or PDF'}</span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {uploadError && <p className="mt-3 text-xs text-rose-400">{uploadError}</p>}

          <div className="mt-5 flex justify-end">
            <button type="submit" className="btn-primary-cosmic text-sm">
              <Award className="h-4 w-4" />
              <span>Save &amp; Index Certificate</span>
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert) => {
          const isPdf = cert.mimeType === 'application/pdf' || cert.fileDataUrl.startsWith('data:application/pdf');
          return (
            <div
              key={cert.id}
              className="holo-panel holo-panel-interactive group flex flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="relative h-44 cursor-pointer overflow-hidden rounded-xl border border-borderglow/20 bg-space/80"
                >
                  {isPdf ? (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-lavender">
                      <FileText className="h-12 w-12" />
                      <span className="font-mono text-xs">PDF CREDENTIAL</span>
                    </div>
                  ) : (
                    <img
                      src={cert.fileDataUrl}
                      alt={cert.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-space/60 opacity-0 transition group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1.5 text-xs font-semibold text-white">
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </span>
                  </div>
                </div>
                <div className="mt-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-lavender">
                    {cert.domain} • {cert.issueDate}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold text-stardust">{cert.title}</h3>
                  <p className="text-xs text-muted">{cert.issuer}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-borderglow/15 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-lavender hover:underline"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Inspect Credential</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteCertificate(cert.id)}
                  aria-label={`Remove ${cert.title}`}
                  className="rounded-lg p-1.5 text-muted hover:bg-rose-500/15 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <CertificateViewerModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
};
