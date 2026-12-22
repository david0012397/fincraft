import React, { useRef, useState } from 'react';
import {
  ShieldCheck,
  Bookmark,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Specialist } from '../../types';

interface SpecialistCardProps {
  specialist: Specialist;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onBook: (specialist: Specialist) => void;
  onViewDetails: (specialist: Specialist) => void;
}

export const SpecialistCard: React.FC<SpecialistCardProps> = ({
  specialist,
  isSaved,
  onToggleSave,
  onBook,
  onViewDetails
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-divider hover:border-champagne-border/80 transition-all duration-200 hover:shadow-floating flex flex-col justify-between overflow-hidden group relative">

      {/* Looped Rescuer Introduction Video */}
      {specialist.introVideoUrl && (
        <div className="relative w-full aspect-[4/3] bg-midnight overflow-hidden border-b border-divider">
          <video
            ref={videoRef}
            src={specialist.introVideoUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            aria-label={`${specialist.name} introduction video`}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle gradient scrim for crisp badge legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-midnight/30 pointer-events-none"
          />

          {/* Top-left Live Now + Founder-Checked Pills */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/85 backdrop-blur-xs border border-emerald-400/50 text-[10px] font-bold text-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{specialist.liveStatus || 'Live Now'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-midnight/80 backdrop-blur-xs border border-white/15 text-[10px] font-semibold text-champagne">
              <ShieldCheck className="w-3 h-3" />
              <span>Founder-Checked</span>
            </span>
          </div>

          {/* Top-right Bookmark */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(specialist.id);
            }}
            className={`absolute top-3 right-3 p-1.5 rounded-lg border backdrop-blur-xs transition-colors ${
              isSaved
                ? 'bg-champagne text-midnight border-champagne'
                : 'bg-midnight/65 text-white hover:bg-midnight border-white/20'
            }`}
            aria-label={isSaved ? 'Remove from saved' : 'Save rescuer'}
            title={isSaved ? 'Saved' : 'Save rescuer'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-midnight' : ''}`} />
          </button>

          {/* Bottom Bar: Intro Label + Sound Toggle */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white/95 tracking-wide">
              Rescuer Introduction
            </span>
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isMuted ? `Unmute ${specialist.name} intro video` : `Mute ${specialist.name} intro video`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-midnight/85 hover:bg-midnight text-white border border-champagne/50 text-[10px] font-bold transition-colors backdrop-blur-xs"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3 h-3 text-champagne" />
                  <span>Tap for Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3 h-3 text-emerald-400" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Fallback meta bar if no video */}
          {!specialist.introVideoUrl && (
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
                  <span>{specialist.liveStatus || 'Live Now'}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate tracking-wide">
                  <ShieldCheck className="w-3 h-3 text-champagne-dark" />
                  <span>Founder-Checked</span>
                </span>
              </div>
            </div>
          )}

          {/* Profile Header */}
          <div className="flex items-start gap-3.5 mb-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm border shrink-0 ${specialist.avatarColor}`}>
              {specialist.avatarInitials}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-midnight truncate">
                {specialist.name}
              </h3>
              <div className="text-xs font-semibold text-champagne-dark mt-0.5">
                {specialist.title}
              </div>
              <div className="text-[11px] text-slate-muted mt-0.5">
                {specialist.credentials[0]}
              </div>
            </div>
          </div>

          {/* Assigned Chapters */}
          <div className="mb-3.5">
            <div className="text-[10px] text-slate-muted uppercase font-bold tracking-wider mb-1.5">
              Assigned CA Foundation Chapters
            </div>
            <div className="space-y-1.5">
              {(specialist.assignedChapters || [specialist.signatureChapter]).map((ch) => (
                <div
                  key={ch}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-alabaster border border-divider text-xs font-semibold text-midnight"
                >
                  <BookOpen className="w-3.5 h-3.5 text-champagne-dark shrink-0" />
                  <span className="truncate">{ch}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate leading-relaxed mb-4">
            {specialist.promise}
          </p>
        </div>

        {/* Card Footer */}
        <div className="pt-4 border-t border-divider space-y-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-muted">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0" />
            <span>Assigned by CRK1 based on chapter &amp; slot</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(specialist)}
              className="flex-1 py-2.5 px-3 text-xs font-semibold text-midnight bg-white hover:bg-slate-50 border border-divider rounded-xl transition-colors text-center"
            >
              View Profile
            </button>
            <button
              type="button"
              onClick={() => onBook(specialist)}
              className="flex-1 py-2.5 px-3 text-xs font-bold text-white bg-midnight hover:bg-midnight-soft rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Book Chapter</span>
              <ArrowRight className="w-3.5 h-3.5 text-champagne" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
