import { Lock } from 'lucide-react';

interface ConsentModalProps {
  onAccept: () => void;
  onDecline: () => void;
}

export default function ConsentModal({ onAccept, onDecline }: ConsentModalProps) {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end z-50">
      <div className="bg-white w-full rounded-t-3xl p-6 pb-8 animate-slide-up">
        {/* Simple Lock Icon */}
        <div className="flex justify-center mb-4">
          <Lock className="w-6 h-6 text-gray-600" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
          Smart Recall & Your Privacy
        </h2>

        {/* Body Text */}
        <div className="mb-6 space-y-3">
          <p className="text-gray-700 text-sm leading-relaxed">
            Your messages stay end-to-end encrypted.
          </p>
          <p className="text-gray-700 text-sm leading-relaxed">
            Smart Recall works only on your device to help you find messages using memory cues like who sent it, what it was, or roughly when.
          </p>
          <p className="text-gray-700 text-sm leading-relaxed">
            WhatsApp cannot read or store your messages.
          </p>
        </div>

        {/* Simple Bullet Points */}
        <div className="space-y-4 mb-6">
          <div className="flex items-start gap-3">
            <span className="text-lg">🔒</span>
            <div>
              <p className="font-medium text-gray-900 text-sm">On-device only</p>
              <p className="text-gray-600 text-sm">Message understanding never leaves your phone</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-lg">👁</span>
            <div>
              <p className="font-medium text-gray-900 text-sm">You're in control</p>
              <p className="text-gray-600 text-sm">Turn off anytime or exclude specific chats</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-lg">✏️</span>
            <div>
              <p className="font-medium text-gray-900 text-sm">Fully editable</p>
              <p className="text-gray-600 text-sm">Review, edit, or remove tags whenever you want</p>
            </div>
          </div>
        </div>

        {/* Optional Link */}
        <button className="text-[#25D366] text-sm font-medium mb-6 block">
          Learn how Smart Recall works
        </button>

        {/* Simple Actions */}
        <div className="space-y-3">
          <button
            onClick={onAccept}
            className="w-full bg-[#25D366] hover:bg-[#20c55a] text-white font-medium py-3 rounded-lg transition-colors"
          >
            Turn On Smart Recall
          </button>
          <button
            onClick={onDecline}
            className="w-full text-[#25D366] font-medium py-3"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
