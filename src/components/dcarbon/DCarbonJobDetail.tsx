"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, FileText, X } from "lucide-react";
import { DCarbonButton } from "./DCarbonButton";
import { JOB_OPENINGS } from "./careersData";
import {
  MatChevronRight,
  MatLocationOn,
  MatShare,
  MatWork,
} from "./MaterialIcons";

interface DCarbonJobDetailProps {
  jobId: string;
  forceMobile?: boolean;
  stickyTopPx?: number;
  onNavigateHome: () => void;
  onNavigateCareers: () => void;
  onNotify: (msg: string) => void;
}

function SectionAccentBar({ label }: { label: string }) {
  return (
    <div
      className="inline-flex items-center gap-4 sm:gap-5 pr-5 sm:pr-6 min-h-[34px] py-1"
      style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
    >
      <span className="w-1 self-stretch bg-[#056C69] rounded-r-[4px] shrink-0" />
      <h2 className="text-[16px] leading-[22px] font-semibold text-[#056C69]">
        {label}
      </h2>
    </div>
  );
}

function UploadDropzone({
  label,
  fileName,
  onSelectFile,
  onClear,
}: {
  label: string;
  fileName: string | null;
  onSelectFile: (name: string) => void;
  onClear: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onSelectFile(files[0].name);
  };

  return (
    <div className="w-full flex flex-col items-start gap-2">
      <label className="text-[14px] leading-[18px] font-medium text-[#013331]">
        {label}
      </label>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {fileName ? (
        <div className="w-full min-h-[80px] px-4 py-3 rounded-[8px] bg-[#056C69]/8 border border-[#056C69]/35 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-[#056C69] shrink-0" />
            <div className="min-w-0">
              <div className="text-[14px] font-medium text-[#013331] truncate">
                {fileName}
              </div>
              <div className="text-[12px] text-[#056C69]">Ready to submit</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClear}
            aria-label={`Remove ${label}`}
            className="p-1.5 rounded-full hover:bg-white text-[#595959] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={`w-full min-h-[80px] px-4 py-3 rounded-[8px] flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer border border-dashed ${
            isDragging
              ? "bg-[#056C69]/10 border-[#056C69]"
              : "bg-[#F0F0F0] border-transparent hover:border-[#056C69]/50"
          }`}
        >
          <span className="text-[14px] leading-[19px] font-medium text-[#4B5563]">
            Drag and drop your {label} here or{" "}
            <span className="text-[#056C69] underline underline-offset-2">
              Browse
            </span>
          </span>
          <span className="text-[13px] leading-[18px] font-normal text-[#626060]">
            Max File Size: 4MB (pdf, doc, docx)
          </span>
        </div>
      )}
    </div>
  );
}

export function DCarbonJobDetail({
  jobId,
  forceMobile = false,
  stickyTopPx = 0,
  onNavigateHome,
  onNavigateCareers,
  onNotify,
}: DCarbonJobDetailProps) {
  const m = forceMobile;

  const job = useMemo(
    () => JOB_OPENINGS.find((j) => j.id === jobId) ?? JOB_OPENINGS[0],
    [jobId]
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [resumeFile, setResumeFile] = useState<string | null>(null);
  const [coverFile, setCoverFile] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Reset application state when switching to a different role
  useEffect(() => {
    setSubmitted(false);
  }, [jobId]);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`https://dcarbon.solutions/careers/${job.id}`)
        .catch(() => {});
    }
    onNotify(`Job link copied for ${job.title}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onNotify(`Application submitted for ${job.title} (preview mode)`);
  };

  return (
    <div className="w-full bg-[#F6F9FC] text-[#1E1E1E]">
      {/* ================================================================
          01 / JOB DETAIL MAIN CONTENT (#F6F9FC, 1280px container)
      ================================================================ */}
      <div
        className={`mx-auto ${
          m
            ? "px-4 pt-10 pb-12 gap-8"
            : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-12 sm:pt-14 pb-14 lg:pb-16 gap-9 lg:gap-10"
        } flex flex-col items-start`}
      >
        {/* 4-Part Breadcrumbs: Home > Resources > Careers > {Job Title} */}
        <nav
          aria-label="Job Detail Breadcrumb"
          className="w-full flex flex-wrap items-center gap-2.5 sm:gap-3 text-[14px] leading-[20px] font-normal"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="text-[#056C69] hover:underline cursor-pointer"
          >
            Home
          </button>
          <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
          <button
            type="button"
            onClick={onNavigateHome}
            className="text-[#056C69] hover:underline cursor-pointer"
          >
            Resources
          </button>
          <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
          <button
            type="button"
            onClick={onNavigateCareers}
            className="text-[#056C69] hover:underline cursor-pointer"
          >
            Careers
          </button>
          <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
          <span className="text-[#6B7280] font-medium truncate max-w-[260px] sm:max-w-none">
            {job.title}
          </span>
        </nav>

        {/* Job Detail Layout (gap 56px) */}
        <div className="w-full flex flex-col items-start gap-10 lg:gap-14">
          {/* Job Heading + Metadata + Share Button (gap 16px) */}
          <div className="w-full flex flex-col items-start gap-4">
            <h1
              className={`${
                m
                  ? "text-[26px] leading-[33px]"
                  : "text-[32px] sm:text-[40px] lg:text-[44px] leading-[40px] sm:leading-[48px] lg:leading-[52px]"
              } font-bold tracking-[-0.02em] text-[#056C69]`}
            >
              {job.title}
            </h1>

            <div className={m ? "w-full flex flex-col items-start gap-4" : "flex flex-wrap items-center gap-4 sm:gap-8"}>
              {/* Location • Employment Type */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[15px] sm:text-[17px] leading-[24px] sm:leading-[26px] font-medium text-[#056C69]">
                <span className="inline-flex items-center gap-2">
                  <MatLocationOn className="w-5 h-5 shrink-0" />
                  <span>{job.location}</span>
                </span>
                <span className="text-[18px] font-bold" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-2">
                  <MatWork className="w-5 h-5 shrink-0" />
                  <span>{job.type}</span>
                </span>
              </div>

              {/* Share This Job — Secondary Utility Pill */}
              <DCarbonButton
                variant="secondary"
                size="sm"
                fullWidth={m}
                showArrow={false}
                leadingIcon={<MatShare className="w-4 h-4 shrink-0" />}
                onClick={handleShare}
              >
                Share This Job
              </DCarbonButton>
            </div>
          </div>

          {/* 2-Column Split: Left 684fr Job Description + Right 572fr Application Form (gap 24px) */}
          <div
            className={`w-full grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-[684fr_572fr] gap-8 lg:gap-6 items-start"
            }`}
          >
            {/* Left Column: Structured Role Description (constrained measure max-w-[66ch]) */}
            <div className="flex flex-col items-start gap-7 min-w-0 max-w-[68ch]">
              {/* 1. About DCarbon */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="About DCarbon" />
                <div className={m ? "px-1" : "px-2 sm:px-6"}>
                  <p className="text-[15.5px] sm:text-[16px] leading-[26px] text-[#4B5563]">
                    {job.aboutCompany}
                  </p>
                </div>
              </section>

              {/* 2. Role Overview */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="Role Overview" />
                <div className={m ? "px-1" : "px-2 sm:px-6"}>
                  <p className="text-[15.5px] sm:text-[16px] leading-[26px] text-[#4B5563]">
                    {job.roleOverview}
                  </p>
                </div>
              </section>

              {/* 3. Key Responsibilities */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="Key Responsibilities" />
                <div
                  className={`w-full flex flex-col gap-5 ${
                    m ? "px-1" : "px-2 sm:px-6"
                  }`}
                >
                  {job.responsibilities.map((group) => (
                    <div key={group.heading} className="flex flex-col gap-2">
                      <h3 className="text-[16px] leading-[24px] font-semibold text-[#012444]">
                        {group.heading}
                      </h3>
                      <ul className="space-y-1.5 pl-5 list-disc marker:text-[#056C69] text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Required Qualifications */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="Required Qualifications" />
                <div className={m ? "px-1" : "px-2 sm:px-6"}>
                  <ul className="space-y-2 pl-5 list-disc marker:text-[#056C69] text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                    {job.requiredQualifications.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 5. Preferred Qualifications */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="Preferred Qualifications" />
                <div className={m ? "px-1" : "px-2 sm:px-6"}>
                  <ul className="space-y-2 pl-5 list-disc marker:text-[#056C69] text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                    {job.preferredQualifications.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 6. Professional Profile */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="Professional Profile" />
                <div
                  className={`flex flex-col gap-2 ${
                    m ? "px-1" : "px-2 sm:px-6"
                  }`}
                >
                  <div className="text-[16px] leading-[24px] font-semibold text-[#012444]">
                    You are:
                  </div>
                  <ul className="space-y-2 pl-5 list-disc marker:text-[#056C69] text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                    {job.professionalProfile.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 7. Compensation & Structure */}
              <section className="w-full flex flex-col items-start gap-4">
                <SectionAccentBar label="Compensation & Structure" />
                <div className={m ? "px-1" : "px-2 sm:px-6"}>
                  <ul className="space-y-2 pl-5 list-disc marker:text-[#056C69] text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                    {job.compensationStructure.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* Right Column: Sticky Application Submission Form (572px, white card, p-6, gap 16px, rounded 12px) */}
            <aside
              style={{
                top: !m ? stickyTopPx + 96 : undefined,
                boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
              }}
              className={`w-full rounded-[12px] bg-white p-5 sm:p-6 flex flex-col items-start gap-4 ${
                !m ? "lg:sticky" : ""
              }`}
            >
              <h2 className="text-[22px] sm:text-[24px] leading-[32px] font-medium text-[#056C69]">
                Application Submission Form
              </h2>

              <div
                className="w-full h-[1px]"
                style={{ backgroundColor: "rgba(5, 108, 105, 0.16)" }}
              />

              {submitted ? (
                <div className="w-full py-8 flex flex-col items-center text-center gap-4">
                  <CheckCircle2 className="w-12 h-12 text-[#056C69]" />
                  <div className="space-y-1.5">
                    <h3 className="text-[20px] font-bold text-[#012444]">
                      Application Submitted
                    </h3>
                    <p className="text-[15px] leading-[24px] text-[#4B5563] max-w-sm">
                      Thank you{fullName ? `, ${fullName}` : ""} for applying to{" "}
                      <span className="font-semibold text-[#013331]">
                        {job.title}
                      </span>
                      . Our hiring team reviews every submission directly and
                      reaches out within 3–5 business days.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <DCarbonButton
                      variant="secondary"
                      size="sm"
                      showArrow={false}
                      onClick={() => {
                        setSubmitted(false);
                        setFullName("");
                        setEmail("");
                        setPhone("");
                        setLinkedin("");
                        setResumeFile(null);
                        setCoverFile(null);
                      }}
                    >
                      Submit Another
                    </DCarbonButton>
                    <DCarbonButton
                      variant="primary"
                      size="sm"
                      onClick={onNavigateCareers}
                    >
                      View All Openings
                    </DCarbonButton>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="w-full flex flex-col items-start gap-4"
                >
                  {/* Personal Information Section */}
                  <div className="w-full flex flex-col items-start gap-4">
                    <h3 className="text-[16px] leading-[24px] font-semibold text-[#056C69]">
                      Personal Information
                    </h3>

                    {/* Full Name */}
                    <div className="w-full flex flex-col items-start gap-2">
                      <label
                        htmlFor="dc-app-name"
                        className="text-[14px] leading-[18px] font-medium text-[#013331]"
                      >
                        Full Name
                      </label>
                      <input
                        id="dc-app-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name"
                        className="w-full h-10 px-4 rounded-[8px] bg-[#F0F0F0] text-[14.5px] text-[#013331] placeholder:text-[#626060] border border-transparent focus:border-[#056C69] focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    {/* Email Address */}
                    <div className="w-full flex flex-col items-start gap-2">
                      <label
                        htmlFor="dc-app-email"
                        className="text-[14px] leading-[18px] font-medium text-[#013331]"
                      >
                        Email Address
                      </label>
                      <input
                        id="dc-app-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        className="w-full h-10 px-4 rounded-[8px] bg-[#F0F0F0] text-[14.5px] text-[#013331] placeholder:text-[#626060] border border-transparent focus:border-[#056C69] focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    {/* Phone Number (+1 pill + input) */}
                    <div className="w-full flex flex-col items-start gap-2">
                      <label
                        htmlFor="dc-app-phone"
                        className="text-[14px] leading-[18px] font-medium text-[#013331]"
                      >
                        Phone Number
                      </label>
                      <div className="w-full flex items-center gap-2">
                        <span className="w-12 h-10 rounded-full bg-[#F0F0F0] flex items-center justify-center text-[15px] text-[#013331] shrink-0 select-none">
                          +1
                        </span>
                        <input
                          id="dc-app-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 000-000-0000"
                          className="flex-1 min-w-0 h-10 px-4 rounded-[8px] bg-[#F0F0F0] text-[14.5px] text-[#013331] placeholder:text-[#626060] border border-transparent focus:border-[#056C69] focus:bg-white outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* LinkedIn Profile URL */}
                    <div className="w-full flex flex-col items-start gap-2">
                      <label
                        htmlFor="dc-app-linkedin"
                        className="text-[14px] leading-[18px] font-medium text-[#013331]"
                      >
                        LinkedIn Profile URL
                      </label>
                      <input
                        id="dc-app-linkedin"
                        type="url"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className="w-full h-10 px-4 rounded-[8px] bg-[#F0F0F0] text-[14.5px] text-[#013331] placeholder:text-[#626060] border border-transparent focus:border-[#056C69] focus:bg-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div
                    className="w-full h-[1px]"
                    style={{ backgroundColor: "rgba(5, 108, 105, 0.16)" }}
                  />

                  {/* Document Upload Section */}
                  <div className="w-full flex flex-col items-start gap-4">
                    <h3 className="text-[16px] leading-[24px] font-semibold text-[#056C69]">
                      Document Upload
                    </h3>

                    <UploadDropzone
                      label="Resume / CV"
                      fileName={resumeFile}
                      onSelectFile={setResumeFile}
                      onClear={() => setResumeFile(null)}
                    />

                    <UploadDropzone
                      label="Cover Letter"
                      fileName={coverFile}
                      onSelectFile={setCoverFile}
                      onClear={() => setCoverFile(null)}
                    />
                  </div>

                  <div
                    className="w-full h-[1px]"
                    style={{ backgroundColor: "rgba(5, 108, 105, 0.16)" }}
                  />

                  {/* Submit Application Section */}
                  <div className="w-full flex flex-col items-start gap-3">
                    <span className="text-[16px] leading-[24px] font-semibold text-[#056C69]">
                      Submit Application
                    </span>
                    <DCarbonButton
                      variant="primary"
                      size="md"
                      type="submit"
                      fullWidth
                    >
                      Submit Application
                    </DCarbonButton>
                  </div>
                </form>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* ================================================================
          02 / CURRENT OPENINGS CALLOUT BAND (#056C69, Exact Figma Spec)
      ================================================================ */}
      <section className="bg-[#056C69] text-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20"
          }`}
        >
          <div
            className={`flex flex-col gap-4 max-w-[1092px] ${
              m ? "items-center text-center w-full" : "items-start"
            }`}
          >
            <h2 className="text-[24px] sm:text-[28px] leading-[32px] sm:leading-[36px] font-bold text-white">
              Current Openings
            </h2>
            <p className="text-[15.5px] sm:text-[18px] leading-[25px] sm:leading-[28px] font-medium text-white/95">
              We are currently hiring across regulatory, infrastructure, and
              market operations.
            </p>
            <DCarbonButton
              variant="secondary"
              tone="on-dark"
              size="md"
              fullWidth={m}
              onClick={onNavigateCareers}
            >
              General Application
            </DCarbonButton>
          </div>
        </div>
      </section>
    </div>
  );
}
