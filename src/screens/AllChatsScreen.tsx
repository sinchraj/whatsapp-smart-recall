import { Camera, Search, QrCode, MoreVertical, MessageCircle, Users, Phone } from 'lucide-react';
import { Screen } from '../App';

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
  isGroup?: boolean;
  avatar: string;
  avatarColor?: string;
  isOnline?: boolean;
}

const CHATS: Chat[] = [
  { id: '1', name: 'My Number (You)', lastMessage: '📷 2 photos', time: '3:06 pm', avatar: '👤', avatarColor: 'bg-blue-500' },
  { id: '2', name: 'Cohort 41 - Nextleap', lastMessage: 'Cohort 41 - PM NextLeap ▶ Hello guys ju...', time: '3:02 pm', avatar: 'NL', avatarColor: 'bg-gray-800', isGroup: true },
  { id: '3', name: 'Papa', lastMessage: '📷 Photo', time: '3:02 pm', avatar: 'P', avatarColor: 'bg-blue-400' },
  { id: '4', name: '+91 96895 86592', lastMessage: 'Hi! I just filled out your survey, would you m...', time: '3:00 pm', avatar: 'S', avatarColor: 'bg-orange-400' },
  { id: '5', name: 'NextLeap- PMF Grad Project', lastMessage: '💡 Discussions ▶ Hey I can help', time: '2:58 pm', avatar: 'NL', avatarColor: 'bg-gray-800', isGroup: true },
  { id: '6', name: 'Craze By Caze💪', lastMessage: 'Sanil Sir Caze: Date: 27-12-2025 Name', time: '2:00 pm', avatar: '👥', avatarColor: 'bg-pink-400', isGroup: true },
  { id: '7', name: 'Thippu Caze', lastMessage: 'You reacted 😂 to "Please don\'t take c...', time: '1:58 pm', avatar: '👤', avatarColor: 'bg-green-400' },
];

interface AllChatsScreenProps {
  smartRecallEnabled: boolean;
  onSmartRecallToggle: (enabled: boolean) => void;
  onNavigate: (screen: Screen) => void;
}

export default function AllChatsScreen({
  smartRecallEnabled,
  onSmartRecallToggle,
  onNavigate,
}: AllChatsScreenProps) {

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#075E54] px-4 pt-8 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-white text-xl font-medium">WhatsApp</h1>
          <div className="flex items-center gap-4">
            <QrCode className="w-6 h-6 text-white" />
            <Camera className="w-6 h-6 text-white" />
            <MoreVertical className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Search Bar with Inline Smart Recall */}
        <div className="relative">
          <div className="bg-white rounded-lg px-4 py-3 flex items-center gap-3 shadow-sm">
            <div
              onClick={() => onNavigate({ type: 'search' })}
              className="flex items-center gap-3 flex-1 cursor-pointer"
            >
              <Search className="w-5 h-5 text-gray-500" />
              <span className="text-gray-500 text-base flex-1">Ask Meta AI or Search</span>
            </div>
            
            {/* Inline Smart Recall Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Smart Recall</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSmartRecallToggle(!smartRecallEnabled);
                }}
                className={`w-5 h-3 rounded-full relative transition-colors duration-200 flex-shrink-0 ${
                  smartRecallEnabled ? 'bg-[#25D366]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-transform duration-200 ${
                    smartRecallEnabled ? 'translate-x-2.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 py-3 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2">
          {['All', 'Unread', 'Favourites', 'Groups'].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === 'All' 
                  ? 'bg-[#25D366] text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
          <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center ml-auto">
            <span className="text-gray-600 text-lg">+</span>
          </button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto chat-scroll">
        {CHATS.map((chat) => (
          <div
            key={chat.id}
            onClick={() =>
              onNavigate({
                type: 'conversation',
                chatName: chat.name,
                isGroup: chat.isGroup || false,
              })
            }
            className="flex items-center gap-3 px-4 py-3 active:bg-gray-50 cursor-pointer border-b border-gray-50"
          >
            {/* Avatar */}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-medium flex-shrink-0 ${chat.avatarColor || 'bg-gray-400'}`}>
              {chat.avatar.length === 1 || chat.avatar.length === 2 ? chat.avatar : (
                <span className="text-2xl">{chat.avatar}</span>
              )}
            </div>
            
            {/* Chat Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium text-gray-900 truncate text-base">{chat.name}</h3>
                <span className="text-xs text-gray-500 ml-2 flex-shrink-0">{chat.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-sm text-gray-600 truncate flex-1">{chat.lastMessage}</p>
                {chat.isGroup && (
                  <div className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">▶</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Unread Badge */}
            {chat.unread && (
              <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-medium">{chat.unread}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-around">
          <div className="flex flex-col items-center py-2">
            <MessageCircle className="w-6 h-6 text-[#075E54]" />
            <span className="text-xs text-[#075E54] font-medium mt-1">Chats</span>
          </div>
          <div className="flex flex-col items-center py-2">
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-gray-400"></div>
            </div>
            <span className="text-xs text-gray-500 mt-1">Updates</span>
          </div>
          <div className="flex flex-col items-center py-2">
            <Users className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-500 mt-1">Communities</span>
          </div>
          <div className="flex flex-col items-center py-2">
            <Phone className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-500 mt-1">Calls</span>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-20 right-4">
        <button className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-2xl">+</span>
        </button>
      </div>
    </div>
  );
}
