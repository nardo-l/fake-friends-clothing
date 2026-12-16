import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { COPY } from '../../lib/copy';

interface AccountModalProps {
  isOpen: boolean;
  customerName: string;
  phone: string;
  address: string;
  onSaveProfile: (name: string, phone: string, address: string) => void;
  onClose: () => void;
  onOpenSupport: () => void;
}

export function AccountModal({
  isOpen,
  customerName,
  phone,
  address,
  onSaveProfile,
  onClose,
  onOpenSupport,
}: AccountModalProps) {
  const [nameInput, setNameInput] = useState(customerName);
  const [phoneInput, setPhoneInput] = useState(phone);
  const [addressInput, setAddressInput] = useState(address);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setNameInput(customerName);
    setPhoneInput(phone);
    setAddressInput(address);
    setSaved(false);
  }, [customerName, phone, address, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(nameInput, phoneInput, addressInput);
    setSaved(true);
    window.setTimeout(() => onClose(), 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white border border-neutral-200 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
          <h2
            id="account-modal-title"
            className="text-xl font-normal tracking-[-0.02em] text-[#111111]"
          >
            {COPY.account.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#111111] hover:opacity-60 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
          {COPY.account.description}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
            >
              {COPY.account.nameLabel}
            </label>
            <input
              id="profile-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={COPY.account.namePlaceholder}
              className="w-full min-h-[44px] px-3 bg-white border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-phone"
              className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
            >
              {COPY.account.phoneLabel}
            </label>
            <input
              id="profile-phone"
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder={COPY.account.phonePlaceholder}
              className="w-full min-h-[44px] px-3 bg-white border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-address"
              className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-1.5"
            >
              {COPY.account.addressLabel}
            </label>
            <input
              id="profile-address"
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              placeholder={COPY.account.addressPlaceholder}
              className="w-full min-h-[44px] px-3 bg-white border border-neutral-300 text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] bg-[#111111] text-white text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {saved ? COPY.account.savedButton : COPY.account.saveButton}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
          <span>{COPY.account.supportPrompt}</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSupport();
            }}
            className="text-[#111111] underline underline-offset-4 cursor-pointer"
          >
            {COPY.account.supportLink}
          </button>
        </div>
      </div>
    </div>
  );
}
