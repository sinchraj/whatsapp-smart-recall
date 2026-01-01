import { useState } from 'react';
import AllChatsScreen from './screens/AllChatsScreen';
import PersonalChatInfo from './screens/PersonalChatInfo';
import GroupChatInfo from './screens/GroupChatInfo';
import ConversationView from './screens/ConversationView';
import SmartRecallSearch from './screens/SmartRecallSearch';
import ConsentModal from './components/ConsentModal';

export type Screen =
  | { type: 'allChats' }
  | { type: 'personalChatInfo'; contactName: string }
  | { type: 'groupChatInfo'; groupName: string }
  | { type: 'conversation'; chatName: string; isGroup: boolean }
  | { type: 'search' };

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>({ type: 'allChats' });
  const [smartRecallEnabled, setSmartRecallEnabled] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSmartRecallToggle = (enabled: boolean) => {
    if (enabled && !smartRecallEnabled) {
      setShowConsentModal(true);
    } else {
      setSmartRecallEnabled(enabled);
    }
  };

  const handleConsentAccept = () => {
    setSmartRecallEnabled(true);
    setShowConsentModal(false);
    setShowToast(true);
    // Hide toast after 3 seconds
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleConsentDecline = () => {
    setSmartRecallEnabled(false);
    setShowConsentModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[375px] h-[812px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-gray-800">
        {/* Status Bar */}
        <div className="bg-white px-6 pt-3 pb-1 flex items-center justify-between text-black text-sm font-medium">
          <span>3:16</span>
          <div className="flex items-center gap-1">
            <span className="text-xs">📶</span>
            <span className="text-xs">📶</span>
            <span className="text-xs">📶</span>
            <span className="text-xs">🔋</span>
            <span className="text-xs">78</span>
          </div>
        </div>
        
        {currentScreen.type === 'allChats' && (
          <AllChatsScreen
            smartRecallEnabled={smartRecallEnabled}
            onSmartRecallToggle={handleSmartRecallToggle}
            onNavigate={setCurrentScreen}
          />
        )}
        {currentScreen.type === 'personalChatInfo' && (
          <PersonalChatInfo
            contactName={currentScreen.contactName}
            onBack={() => setCurrentScreen({ type: 'allChats' })}
          />
        )}
        {currentScreen.type === 'groupChatInfo' && (
          <GroupChatInfo
            groupName={currentScreen.groupName}
            onBack={() => setCurrentScreen({ type: 'allChats' })}
          />
        )}
        {currentScreen.type === 'conversation' && (
          <ConversationView
            chatName={currentScreen.chatName}
            isGroup={currentScreen.isGroup}
            onBack={() => setCurrentScreen({ type: 'allChats' })}
            onOpenInfo={() => {
              if (currentScreen.isGroup) {
                setCurrentScreen({ type: 'groupChatInfo', groupName: currentScreen.chatName });
              } else {
                setCurrentScreen({ type: 'personalChatInfo', contactName: currentScreen.chatName });
              }
            }}
          />
        )}
        {currentScreen.type === 'search' && (
          <SmartRecallSearch
            onBack={() => setCurrentScreen({ type: 'allChats' })}
            onNavigateToMessage={(chatName: string, isGroup: boolean) => {
              setCurrentScreen({ type: 'conversation', chatName, isGroup });
            }}
          />
        )}

        {showConsentModal && (
          <ConsentModal
            onAccept={handleConsentAccept}
            onDecline={handleConsentDecline}
          />
        )}
        
        {/* Minimal Toast */}
        {showToast && (
          <div className="absolute bottom-24 left-4 right-4 z-40 animate-slide-up">
            <div className="bg-gray-800 text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-center">
              <span className="text-sm">Smart Recall is on</span>
            </div>
          </div>
        )}
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full"></div>
      </div>
    </div>
  );
}

export default App;
