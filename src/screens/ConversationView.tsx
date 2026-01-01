import { ArrowLeft, MoreVertical, Check, Phone, VideoIcon, Paperclip, Mic, Camera, Smile, Edit2, X } from 'lucide-react';
import { useState } from 'react';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  thumbnail: string;
  time: string;
}

interface Message {
  id: string;
  text?: string;
  type: 'text' | 'image' | 'video' | 'media-grid' | 'pdf' | 'link' | 'forwarded';
  time: string;
  sent: boolean;
  tags?: string[];
  media?: MediaItem[];
  isForwarded?: boolean;
}

const MESSAGES: Message[] = [
  {
    id: '0',
    type: 'forwarded',
    isForwarded: true,
    time: '11:59 am',
    sent: false,
    media: [
      { id: '1', type: 'video', thumbnail: '/api/placeholder/150/150', time: '11:59 am' },
      { id: '2', type: 'image', thumbnail: '/api/placeholder/150/150', time: '11:59 am' },
      { id: '3', type: 'image', thumbnail: '/api/placeholder/150/150', time: '11:59 am' },
      { id: '4', type: 'image', thumbnail: '/api/placeholder/150/150', time: '11:59 am' },
    ]
  },
  {
    id: '1',
    type: 'image',
    time: '3:02 pm',
    sent: false,
    media: [{ id: '5', type: 'image', thumbnail: '/api/placeholder/200/300', time: '3:02 pm' }],
    tags: ['Recipe']
  },
  {
    id: '2',
    type: 'pdf',
    time: '9:15 am',
    sent: false,
    tags: ['Invoice']
  },
  {
    id: '3',
    text: 'Here is the new office address for tomorrow',
    type: 'text',
    time: '2:30 pm',
    sent: false,
    tags: ['Address']
  },
  {
    id: '4',
    type: 'link',
    time: '10:48 am',
    sent: false,
    text: 'Check out this location'
  },
  {
    id: '5',
    type: 'video',
    time: '11:30 am',
    sent: false,
    media: [{ id: '6', type: 'video', thumbnail: '/api/placeholder/200/150', time: '11:30 am' }]
  }
];

interface ConversationViewProps {
  chatName: string;
  isGroup: boolean;
  onBack: () => void;
  onOpenInfo: () => void;
}

export default function ConversationView({
  chatName,
  onBack,
  onOpenInfo,
}: ConversationViewProps) {
  const [editingTag, setEditingTag] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [tags, setTags] = useState<Record<string, { type: string; category: string }>>({
    '1': { type: 'Image', category: 'Recipe' }, // Single image
    '2': { type: 'PDF', category: 'Invoice' }, // PDF
    '3': { type: 'Text', category: 'Address' }, // Tagged text
    '4': { type: 'Link', category: 'Address' }, // Link
    '5': { type: 'Video', category: 'Event' } // Video
  });

  // Deterministic tag generation based on message type
  const getTagForMessageType = (message: Message): { type: string; category: string } | null => {
    switch (message.type) {
      case 'image':
        return { type: 'Image', category: 'Recipe' };
      case 'video':
        return { type: 'Video', category: 'Event' };
      case 'pdf':
        return { type: 'PDF', category: 'Invoice' };
      case 'link':
        return { type: 'Link', category: 'Address' };
      case 'text':
        // Check if it's a tagged text message
        if (message.text?.toLowerCase().includes('address')) return { type: 'Text', category: 'Address' };
        if (message.text?.toLowerCase().includes('recipe')) return { type: 'Text', category: 'Recipe' };
        if (message.text?.toLowerCase().includes('note')) return { type: 'Text', category: 'Notes' };
        if (message.text?.toLowerCase().includes('instruction')) return { type: 'Text', category: 'Instructions' };
        return null; // Regular text messages don't get tags
      default:
        return null;
    }
  };

  // Get tag for media items in grids
  const getMediaItemTag = (mediaItem: MediaItem): { type: string; category: string } => {
    return mediaItem.type === 'video' 
      ? { type: 'Video', category: 'Event' }
      : { type: 'Image', category: 'Recipe' };
  };

  const handleTagEdit = (messageId: string, currentTag: string) => {
    setEditingTag(messageId);
    setEditValue(currentTag);
  };

  const handleTagConfirm = (messageId: string) => {
    if (editValue.trim()) {
      // Handle media item tags differently
      if (messageId.includes('-media-')) {
        // For media items, we don't persist changes in this demo
        // In a real app, you'd update the media item tag
      } else {
        setTags(prev => ({
          ...prev,
          [messageId]: { 
            ...prev[messageId], 
            category: editValue.trim() 
          }
        }));
      }
    }
    setEditingTag(null);
    setEditValue('');
  };

  const handleTagCancel = () => {
    setEditingTag(null);
    setEditValue('');
  };

  const EditableTag = ({ messageId, tagData, isMediaOverlay = false }: { 
    messageId: string; 
    tagData: { type: string; category: string };
    isMediaOverlay?: boolean;
  }) => {
    const isEditing = editingTag === messageId;

    if (isEditing) {
      return (
        <div className="inline-flex items-center gap-1">
          <span className={`text-xs ${isMediaOverlay ? 'text-white' : 'text-gray-500'}`}>
            {tagData.type} ·
          </span>
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className={`border rounded text-xs px-1.5 py-0.5 w-16 outline-none ${
              isMediaOverlay 
                ? 'bg-black bg-opacity-70 text-white border-gray-400 focus:border-white' 
                : 'bg-white border-gray-300 text-gray-900 focus:border-[#25D366]'
            }`}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTagConfirm(messageId);
              if (e.key === 'Escape') handleTagCancel();
            }}
          />
          <button
            onClick={() => handleTagConfirm(messageId)}
            className={`p-0.5 ${isMediaOverlay ? 'text-green-400 hover:text-green-300' : 'text-[#25D366] hover:text-green-700'}`}
          >
            <Check className="w-3 h-3" />
          </button>
          <button
            onClick={handleTagCancel}
            className={`p-0.5 ${isMediaOverlay ? 'text-gray-300 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`}
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      );
    }

    return (
      <button
        onClick={() => handleTagEdit(messageId, tagData.category)}
        className={`inline-flex items-center gap-1 rounded text-xs px-1.5 py-0.5 transition-colors ${
          isMediaOverlay
            ? 'bg-black bg-opacity-50 hover:bg-opacity-70 text-white border border-gray-400'
            : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600'
        }`}
      >
        <span>{tagData.type} · {tagData.category}</span>
        <Edit2 className="w-2.5 h-2.5 opacity-60" />
      </button>
    );
  };
  const renderMediaGrid = (media: MediaItem[], messageId: string) => {
    if (media.length === 1) {
      return (
        <div className="relative">
          <div className="w-48 h-64 bg-gray-200 rounded-lg overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
              <span className="text-gray-600 text-sm">Image/Video</span>
            </div>
          </div>
          {media[0].type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-l-4 border-l-white border-y-2 border-y-transparent ml-1"></div>
              </div>
            </div>
          )}
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
            <EditableTag 
              messageId={`${messageId}-media-0`}
              tagData={getMediaItemTag(media[0])}
              isMediaOverlay={true}
            />
            <span className="text-gray-300">·</span>
            <span>{media[0].time}</span>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-2 gap-1 w-64">
        {media.slice(0, 4).map((item, index) => (
          <div key={item.id} className="relative">
            <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <span className="text-gray-600 text-xs">
                  {item.type === 'video' ? 'Video' : 'Image'}
                </span>
              </div>
            </div>
            {item.type === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-l-3 border-l-white border-y-1.5 border-y-transparent ml-0.5"></div>
                </div>
              </div>
            )}
            {index === 3 && media.length > 4 && (
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">+{media.length - 4}</span>
              </div>
            )}
            <div className="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-1 py-0.5 rounded text-[10px] flex items-center gap-1">
              <EditableTag 
                messageId={`${messageId}-media-${index}`}
                tagData={getMediaItemTag(item)}
                isMediaOverlay={true}
              />
              <span className="text-gray-300">·</span>
              <span>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-full bg-[#ECE5DD] whatsapp-bg flex flex-col">
      {/* Header */}
      <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3 shadow-md">
        <button onClick={onBack} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button onClick={onOpenInfo} className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white font-medium">
            P
          </div>
          <div className="text-left">
            <h1 className="text-white text-base font-medium">{chatName}</h1>
            <p className="text-white text-xs opacity-80">last seen today at 3:02 pm</p>
          </div>
        </button>
        <div className="flex items-center gap-4">
          <button className="text-white">
            <VideoIcon className="w-6 h-6" />
          </button>
          <button className="text-white">
            <Phone className="w-6 h-6" />
          </button>
          <button className="text-white">
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 chat-scroll">
        {MESSAGES.map((message) => (
          <div key={message.id} className="space-y-1">
            {message.isForwarded && (
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 ml-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <span className="italic">Forwarded</span>
              </div>
            )}
            
            <div className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-lg overflow-hidden message-bubble ${
                message.sent ? 'bg-[#DCF8C6]' : 'bg-white'
              }`}>
                {message.media && (
                  <div className="p-1">
                    {renderMediaGrid(message.media, message.id)}
                  </div>
                )}
                
                {message.type === 'pdf' && (
                  <div className="p-3">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
                      <div className="w-10 h-10 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
                        PDF
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          November Invoice.pdf
                        </p>
                        <p className="text-xs text-gray-500">245 KB</p>
                      </div>
                    </div>
                  </div>
                )}

                {message.type === 'link' && (
                  <div className="p-3">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-xs text-blue-600 mb-1">maps.google.com</p>
                      <p className="text-sm font-medium text-gray-900">New Office Location</p>
                      <p className="text-xs text-gray-600 mt-1">123 Business Park, Tech City</p>
                    </div>
                  </div>
                )}
                
                {message.text && (
                  <div className="px-3 py-2">
                    <p className="text-sm text-gray-900 break-words">{message.text}</p>
                  </div>
                )}
                
                {/* Render tags for all eligible message types */}
                {(message.type === 'image' || message.type === 'video' || message.type === 'pdf' || message.type === 'link' || 
                  (message.type === 'text' && getTagForMessageType(message))) && !message.media && (
                  <div className="flex items-center justify-end gap-1 px-3 pb-2">
                    {(() => {
                      const tagData = tags[message.id] || getTagForMessageType(message);
                      return tagData ? (
                        <EditableTag 
                          messageId={message.id}
                          tagData={tagData}
                        />
                      ) : null;
                    })()}
                    <span className="text-gray-400 mx-0.5">·</span>
                    <span className="text-xs text-gray-500">{message.time}</span>
                    {message.sent && (
                      <div className="flex ml-1">
                        <Check className="w-3 h-3 text-blue-500" />
                        <Check className="w-3 h-3 text-blue-500 -ml-1.5" />
                      </div>
                    )}
                  </div>
                )}

                {/* For media messages, tags are rendered within the media grid */}
                {message.media && (
                  <div className="flex items-center justify-end gap-1 px-3 pb-2">
                    <span className="text-xs text-gray-500">{message.time}</span>
                    {message.sent && (
                      <div className="flex ml-1">
                        <Check className="w-3 h-3 text-blue-500" />
                        <Check className="w-3 h-3 text-blue-500 -ml-1.5" />
                      </div>
                    )}
                  </div>
                )}

                {/* For messages without eligible tags (like forwarded or regular text) */}
                {!message.media && message.type !== 'image' && message.type !== 'video' && 
                 message.type !== 'pdf' && message.type !== 'link' && 
                 (message.type !== 'text' || !getTagForMessageType(message)) && (
                  <div className="flex items-center justify-end gap-1 px-3 pb-2">
                    <span className="text-xs text-gray-500">{message.time}</span>
                    {message.sent && (
                      <div className="flex ml-1">
                        <Check className="w-3 h-3 text-blue-500" />
                        <Check className="w-3 h-3 text-blue-500 -ml-1.5" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-[#F0F0F0] px-2 py-2 flex items-center gap-2">
        <div className="flex-1 bg-white border border-gray-300 rounded-full flex items-center px-4 py-2 shadow-sm">
          <button className="text-gray-500 mr-2">
            <Smile className="w-5 h-5" />
          </button>
          <input
            type="text"
            placeholder="Message"
            className="flex-1 text-sm outline-none"
          />
          <button className="text-gray-500 ml-2">
            <Paperclip className="w-5 h-5" />
          </button>
          <button className="text-gray-500 ml-2">
            <Camera className="w-5 h-5" />
          </button>
        </div>
        <button className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md">
          <Mic className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
