import React, { useState } from 'react';
import { InviteData, CeremonyFunction, StoryPhoto } from '../types/invite';
import {
  X,
  Upload,
  Music,
  Calendar,
  MapPin,
  Users,
  Camera,
  Trash2,
  Plus,
  RotateCcw,
  Download,
  Sparkles,
} from 'lucide-react';

interface CustomizeInviteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: InviteData;
  onChange: (updated: InviteData) => void;
  onResetDefault: () => void;
  onDownloadStandaloneHtml: () => void;
}

export const CustomizeInviteDrawer: React.FC<CustomizeInviteDrawerProps> = ({
  isOpen,
  onClose,
  data,
  onChange,
  onResetDefault,
  onDownloadStandaloneHtml,
}) => {
  const [activeTab, setActiveTab] = useState<
    'couple' | 'dateVenue' | 'events' | 'photosMusic'
  >('couple');

  if (!isOpen) return null;

  const updateField = <K extends keyof InviteData>(key: K, value: InviteData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handleHeroPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('heroPhotoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddStoryPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const newPhoto: StoryPhoto = {
            id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            url: reader.result,
            captionBengali: 'আমাদের শুভ আংটি বদলের মুহূর্ত',
            captionEnglish: 'A special memory from our journey together.',
          };
          onChange({
            ...data,
            photos: [...data.photos, newPhoto],
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleMp3Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...data,
          customMp3DataUrl: reader.result,
          customMp3Name: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateFunction = (
    idx: number,
    field: keyof CeremonyFunction,
    value: string
  ) => {
    const updated = data.functions.map((fn, i) =>
      i === idx ? { ...fn, [field]: value } : fn
    );
    updateField('functions', updated);
  };

  const handleAddFunction = () => {
    const newFn: CeremonyFunction = {
      id: `fn-${Date.now()}`,
      titleBengali: 'শুভ অনুষ্ঠান',
      titleEnglish: 'Special Celebration',
      dayAndDate: `${data.eventDayNumber} ${data.eventMonthYear} · 7:00 PM`,
      time: '7:00 PM Onwards',
      venue: data.venueName,
      dressCode: 'Festive Traditional',
      swatchColor: '#d4af37',
      themeBg: 'linear-gradient(160deg, #fff5e4 0%, #f5deb3 100%)',
      iconType: 'rings',
    };
    updateField('functions', [...data.functions, newFn]);
  };

  const handleRemoveFunction = (idx: number) => {
    if (data.functions.length <= 1) return;
    updateField(
      'functions',
      data.functions.filter((_, i) => i !== idx)
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Customize Ring Ceremony Details"
    >
      <div className="relative w-full max-w-lg bg-[#fdf8f4] text-[#2c1810] h-full flex flex-col shadow-2xl border-l border-[#d4af37]">
        {/* Drawer Header */}
        <div className="px-5 py-4 wine-velvet-bg text-[#fdf6f0] flex items-center justify-between border-b border-[#d4af37]/50">
          <div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#f3e5ab]" />
              <h2 className="font-serif-display text-lg font-semibold text-[#f3e5ab]">
                Customize Your Ring Ceremony Invite
              </h2>
            </div>
            <p className="font-bengali text-xs text-white/80 mt-0.5">
              পাত্র-পাত্রীর নাম, তারিখ, ভেন্যু, ছবি ও গান এখানে পরিবর্তন করুন
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization panel"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="grid grid-cols-4 gap-1 p-2 bg-[#f3e5d8] border-b border-[#d4af37]/40">
          <button
            type="button"
            onClick={() => setActiveTab('couple')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'couple'
                ? 'bg-[#6e1f2f] text-white shadow-xs'
                : 'text-[#6e1f2f] hover:bg-white/60'
            }`}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>Names</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dateVenue')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'dateVenue'
                ? 'bg-[#6e1f2f] text-white shadow-xs'
                : 'text-[#6e1f2f] hover:bg-white/60'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Date &amp; Venue</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('events')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'events'
                ? 'bg-[#6e1f2f] text-white shadow-xs'
                : 'text-[#6e1f2f] hover:bg-white/60'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>Schedule</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('photosMusic')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'photosMusic'
                ? 'bg-[#6e1f2f] text-white shadow-xs'
                : 'text-[#6e1f2f] hover:bg-white/60'
            }`}
          >
            <Music className="w-3.5 h-3.5 shrink-0" />
            <span>Photos/Song</span>
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {activeTab === 'couple' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  Groom Details · পাত্রের তথ্য
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Groom Name (English)
                    </label>
                    <input
                      type="text"
                      value={data.groomName}
                      onChange={(e) => updateField('groomName', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Groom Name (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={data.groomBengaliName}
                      onChange={(e) =>
                        updateField('groomBengaliName', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs font-bengali"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Father&apos;s Name
                    </label>
                    <input
                      type="text"
                      value={data.groomFather}
                      onChange={(e) => updateField('groomFather', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Mother&apos;s Name
                    </label>
                    <input
                      type="text"
                      value={data.groomMother}
                      onChange={(e) => updateField('groomMother', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  Bride Details · পাত্রীর তথ্য
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Bride Name (English)
                    </label>
                    <input
                      type="text"
                      value={data.brideName}
                      onChange={(e) => updateField('brideName', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Bride Name (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={data.brideBengaliName}
                      onChange={(e) =>
                        updateField('brideBengaliName', e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs font-bengali"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Father&apos;s Name
                    </label>
                    <input
                      type="text"
                      value={data.brideFather}
                      onChange={(e) => updateField('brideFather', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Mother&apos;s Name
                    </label>
                    <input
                      type="text"
                      value={data.brideMother}
                      onChange={(e) => updateField('brideMother', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  Invitation Lines &amp; Closing
                </h3>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Bengali Invitation Line
                  </label>
                  <input
                    type="text"
                    value={data.inviteLineBengali}
                    onChange={(e) =>
                      updateField('inviteLineBengali', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs font-bengali"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    English Invitation Line
                  </label>
                  <input
                    type="text"
                    value={data.inviteLineEnglish}
                    onChange={(e) =>
                      updateField('inviteLineEnglish', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Family Closing Line
                  </label>
                  <input
                    type="text"
                    value={data.closingFamilyLine}
                    onChange={(e) =>
                      updateField('closingFamilyLine', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dateVenue' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  Ring Ceremony Date &amp; Time · তারিখ ও শুভ সময়
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Day of Week
                    </label>
                    <input
                      type="text"
                      value={data.eventDayOfWeek}
                      onChange={(e) =>
                        updateField('eventDayOfWeek', e.target.value)
                      }
                      placeholder="SUNDAY · রবিবার"
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Day Number
                    </label>
                    <input
                      type="text"
                      value={data.eventDayNumber}
                      onChange={(e) =>
                        updateField('eventDayNumber', e.target.value)
                      }
                      placeholder="14"
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                      Month &amp; Year
                    </label>
                    <input
                      type="text"
                      value={data.eventMonthYear}
                      onChange={(e) =>
                        updateField('eventMonthYear', e.target.value)
                      }
                      placeholder="February 2027"
                      className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Countdown Target Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    value={data.eventFullDateISO.slice(0, 16)}
                    onChange={(e) =>
                      updateField('eventFullDateISO', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Muhurat / Ceremony Timing Line
                  </label>
                  <input
                    type="text"
                    value={data.muhuratTimeLine}
                    onChange={(e) =>
                      updateField('muhuratTimeLine', e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  Venue &amp; Google Maps · ভেন্যু ও ঠিকানা
                </h3>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Venue Name
                  </label>
                  <input
                    type="text"
                    value={data.venueName}
                    onChange={(e) => updateField('venueName', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Hall / Lawn Name
                  </label>
                  <input
                    type="text"
                    value={data.venueHall}
                    onChange={(e) => updateField('venueHall', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Full Venue Address
                  </label>
                  <textarea
                    rows={2}
                    value={data.venueAddress}
                    onChange={(e) => updateField('venueAddress', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Google Maps Link
                  </label>
                  <input
                    type="url"
                    value={data.googleMapsUrl}
                    onChange={(e) => updateField('googleMapsUrl', e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#5c3327] font-medium">
                  Customize the 3D swipeable Ring Ceremony cards:
                </p>
                <button
                  type="button"
                  onClick={handleAddFunction}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#6e1f2f] text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Card</span>
                </button>
              </div>

              {data.functions.map((fn, idx) => (
                <div
                  key={fn.id}
                  className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/60 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#6e1f2f]">
                      Card #{idx + 1} · {fn.titleEnglish}
                    </span>
                    {data.functions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveFunction(idx)}
                        className="text-xs text-red-700 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#5c3327]">
                        Title (English)
                      </label>
                      <input
                        type="text"
                        value={fn.titleEnglish}
                        onChange={(e) =>
                          handleUpdateFunction(idx, 'titleEnglish', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#d4af37]/60 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#5c3327]">
                        Title (বাংলা)
                      </label>
                      <input
                        type="text"
                        value={fn.titleBengali}
                        onChange={(e) =>
                          handleUpdateFunction(idx, 'titleBengali', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#d4af37]/60 text-xs font-bengali"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#5c3327]">
                        Day &amp; Time Header (Optional)
                      </label>
                      <input
                        type="text"
                        value={fn.dayAndDate}
                        onChange={(e) =>
                          handleUpdateFunction(idx, 'dayAndDate', e.target.value)
                        }
                        placeholder="Leave blank if no specific time"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#d4af37]/60 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#5c3327]">
                        Place / Hall
                      </label>
                      <input
                        type="text"
                        value={fn.venue}
                        onChange={(e) =>
                          handleUpdateFunction(idx, 'venue', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#d4af37]/60 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'photosMusic' && (
            <div className="space-y-4">
              {/* Background Music & YouTube Song */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  Music &amp; &ldquo;Our Song&rdquo; YouTube Link
                </h3>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    Upload Custom MP3 Song (plays on book open)
                  </label>
                  <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#6e1f2f] bg-[#fdf6f0] hover:bg-[#f7e8e4] text-xs font-semibold text-[#6e1f2f] cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" />
                    <span className="truncate max-w-[260px]">
                      {data.customMp3Name || 'Choose MP3 file...'}
                    </span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleMp3Upload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    YouTube Song URL (&ldquo;Our Song&rdquo; button)
                  </label>
                  <input
                    type="url"
                    value={data.youtubeSongUrl}
                    onChange={(e) =>
                      updateField('youtubeSongUrl', e.target.value)
                    }
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5c3327] mb-1">
                    YouTube Button Label
                  </label>
                  <input
                    type="text"
                    value={data.youtubeSongTitle}
                    onChange={(e) =>
                      updateField('youtubeSongTitle', e.target.value)
                    }
                    placeholder="Our Song"
                    className="w-full px-3 py-2 rounded-xl border border-[#d4af37]/60 text-xs"
                  />
                </div>
              </div>

              {/* First Page Arch Background Photo */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                  First Page Arch Background Photo
                </h3>
                <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#6e1f2f] bg-[#fdf6f0] hover:bg-[#f7e8e4] text-xs font-semibold text-[#6e1f2f] cursor-pointer">
                  <Camera className="w-4 h-4" />
                  <span>Upload First Page Couple Portrait</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleHeroPhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Our Story Gallery Photos */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#d4af37]/50 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#6e1f2f]">
                    &ldquo;Our Story&rdquo; Carousel Photos ({data.photos.length})
                  </h3>
                  <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#6e1f2f] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Photos</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleAddStoryPhoto}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="space-y-2.5">
                  {data.photos.map((ph, idx) => (
                    <div
                      key={ph.id}
                      className="flex items-start gap-2.5 p-2 rounded-xl border border-[#d4af37]/40 bg-[#fdf9f5]"
                    >
                      <img
                        src={ph.url}
                        alt={`Story ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-14 h-16 rounded-lg object-cover shrink-0 border border-[#d4af37]/50"
                      />
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <input
                          type="text"
                          value={ph.captionBengali}
                          onChange={(e) => {
                            const next = data.photos.map((item, i) =>
                              i === idx
                                ? { ...item, captionBengali: e.target.value }
                                : item
                            );
                            updateField('photos', next);
                          }}
                          placeholder="Bengali caption"
                          className="w-full px-2 py-1 rounded border border-[#d4af37]/50 text-[11px] font-bengali bg-white"
                        />
                        <input
                          type="text"
                          value={ph.captionEnglish}
                          onChange={(e) => {
                            const next = data.photos.map((item, i) =>
                              i === idx
                                ? { ...item, captionEnglish: e.target.value }
                                : item
                            );
                            updateField('photos', next);
                          }}
                          placeholder="English caption"
                          className="w-full px-2 py-1 rounded border border-[#d4af37]/50 text-[11px] bg-white"
                        />
                      </div>
                      {data.photos.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'photos',
                              data.photos.filter((_, i) => i !== idx)
                            )
                          }
                          aria-label="Remove photo"
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 bg-[#f3e5d8] border-t border-[#d4af37]/50 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#6e1f2f]/40 bg-white/80 hover:bg-white text-xs font-semibold text-[#6e1f2f]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDownloadStandaloneHtml}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d4af37] bg-[#4c121e] hover:bg-[#380b15] text-[#f3e5ab] text-xs font-semibold shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export HTML (Netlify)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#6e1f2f] hover:bg-[#521420] text-white text-xs font-semibold shadow-sm"
            >
              <span>Save &amp; Preview</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
