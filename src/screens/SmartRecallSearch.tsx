import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';

interface SearchSuggestion {
  who: string;
  what: string;
  type: string;
  when: string;
  chatName?: string;
  isGroup?: boolean;
}

interface SearchResult {
  preview: string;
  chatName: string;
  confidence: string;
  type: string;
  when: string;
}

const SUGGESTIONS_MAP: Record<string, SearchSuggestion[]> = {
  // Liki searches
  liki: [
    { who: 'Liki ⭐', what: 'Invoice', type: 'PDF', when: 'Last Tuesday' },
    { who: 'Liki ⭐', what: 'Recipe', type: 'Image', when: 'Last month' },
    { who: 'Liki ⭐', what: 'Address', type: 'Text', when: '2 weeks ago' },
  ],
  'liki invoice': [
    { who: 'Liki ⭐', what: 'Invoice', type: 'PDF', when: 'Last Tuesday' },
    { who: 'Liki ⭐', what: 'Invoice', type: 'Image', when: '3 weeks ago' },
  ],
  
  // Papa searches
  papa: [
    { who: 'Papa', what: 'Photo', type: 'Image', when: 'Today' },
    { who: 'Papa', what: 'Address', type: 'Text', when: 'Yesterday' },
    { who: 'Papa', what: 'Recipe', type: 'Image', when: 'Last week' },
  ],
  'papa photo': [
    { who: 'Papa', what: 'Photo', type: 'Image', when: 'Today' },
    { who: 'Papa', what: 'Photo', type: 'Image', when: '2 days ago' },
  ],
  
  // My Number searches
  'my number': [
    { who: 'My Number (You)', what: 'Photos', type: 'Image', when: 'Today' },
    { who: 'My Number (You)', what: 'Document', type: 'PDF', when: 'Yesterday' },
  ],
  
  // Cohort searches
  cohort: [
    { who: 'Cohort 41 - Nextleap', what: 'Discussion', type: 'Text', when: 'Today', chatName: 'Cohort 41 - Nextleap', isGroup: true },
    { who: 'Cohort 41 - Nextleap', what: 'Assignment', type: 'PDF', when: 'Yesterday', chatName: 'Cohort 41 - Nextleap', isGroup: true },
    { who: 'Cohort 41 - Nextleap', what: 'Video', type: 'Video', when: 'Last week', chatName: 'Cohort 41 - Nextleap', isGroup: true },
  ],
  'cohort assignment': [
    { who: 'Cohort 41 - Nextleap', what: 'Assignment', type: 'PDF', when: 'Yesterday', chatName: 'Cohort 41 - Nextleap', isGroup: true },
    { who: 'Cohort 41 - Nextleap', what: 'Assignment', type: 'Text', when: 'Last week', chatName: 'Cohort 41 - Nextleap', isGroup: true },
  ],
  
  // NextLeap PMF searches
  nextleap: [
    { who: 'NextLeap- PMF Grad Project', what: 'Discussion', type: 'Text', when: 'Today', chatName: 'NextLeap- PMF Grad Project', isGroup: true },
    { who: 'NextLeap- PMF Grad Project', what: 'Project Plan', type: 'PDF', when: 'Yesterday', chatName: 'NextLeap- PMF Grad Project', isGroup: true },
  ],
  
  // Craze By Caze searches
  craze: [
    { who: 'Craze By Caze💪', what: 'Schedule', type: 'Text', when: 'Today', chatName: 'Craze By Caze💪', isGroup: true },
    { who: 'Craze By Caze💪', what: 'Workout Video', type: 'Video', when: 'Yesterday', chatName: 'Craze By Caze💪', isGroup: true },
  ],
  
  // Thippu searches
  thippu: [
    { who: 'Thippu Caze', what: 'Reaction', type: 'Text', when: 'Today' },
    { who: 'Thippu Caze', what: 'Photo', type: 'Image', when: 'Yesterday' },
  ],
  
  // Phone number searches
  '96895': [
    { who: '+91 96895 86592', what: 'Survey', type: 'Text', when: 'Today' },
    { who: '+91 96895 86592', what: 'Form', type: 'Link', when: 'Yesterday' },
  ],
  
  // Generic searches
  invoice: [
    { who: 'Liki ⭐', what: 'Invoice', type: 'PDF', when: 'Last Tuesday' },
    { who: 'Papa', what: 'Invoice', type: 'Image', when: 'Last week' },
    { who: 'Cohort 41 - Nextleap', what: 'Invoice', type: 'PDF', when: '2 weeks ago', chatName: 'Cohort 41 - Nextleap', isGroup: true },
  ],
  recipe: [
    { who: 'Liki ⭐', what: 'Recipe', type: 'Image', when: 'Last month' },
    { who: 'Papa', what: 'Recipe', type: 'Image', when: 'Last week' },
    { who: 'Family Group', what: 'Recipe', type: 'Text', when: '2 weeks ago', isGroup: true },
  ],
  photo: [
    { who: 'Papa', what: 'Photo', type: 'Image', when: 'Today' },
    { who: 'My Number (You)', what: 'Photos', type: 'Image', when: 'Today' },
    { who: 'Thippu Caze', what: 'Photo', type: 'Image', when: 'Yesterday' },
  ],
  address: [
    { who: 'Liki ⭐', what: 'Address', type: 'Text', when: '2 weeks ago' },
    { who: 'Papa', what: 'Address', type: 'Text', when: 'Yesterday' },
    { who: '+91 96895 86592', what: 'Address', type: 'Link', when: 'Last week' },
  ],
  video: [
    { who: 'Cohort 41 - Nextleap', what: 'Video', type: 'Video', when: 'Last week', chatName: 'Cohort 41 - Nextleap', isGroup: true },
    { who: 'Craze By Caze💪', what: 'Workout Video', type: 'Video', when: 'Yesterday', chatName: 'Craze By Caze💪', isGroup: true },
  ],
  document: [
    { who: 'My Number (You)', what: 'Document', type: 'PDF', when: 'Yesterday' },
    { who: 'NextLeap- PMF Grad Project', what: 'Project Plan', type: 'PDF', when: 'Yesterday', chatName: 'NextLeap- PMF Grad Project', isGroup: true },
  ],
  
  // Time-based searches
  today: [
    { who: 'Papa', what: 'Photo', type: 'Image', when: 'Today' },
    { who: 'My Number (You)', what: 'Photos', type: 'Image', when: 'Today' },
    { who: 'Cohort 41 - Nextleap', what: 'Discussion', type: 'Text', when: 'Today', chatName: 'Cohort 41 - Nextleap', isGroup: true },
    { who: 'Craze By Caze💪', what: 'Schedule', type: 'Text', when: 'Today', chatName: 'Craze By Caze💪', isGroup: true },
  ],
  yesterday: [
    { who: 'Papa', what: 'Address', type: 'Text', when: 'Yesterday' },
    { who: 'My Number (You)', what: 'Document', type: 'PDF', when: 'Yesterday' },
    { who: 'Cohort 41 - Nextleap', what: 'Assignment', type: 'PDF', when: 'Yesterday', chatName: 'Cohort 41 - Nextleap', isGroup: true },
  ],
  'last week': [
    { who: 'Papa', what: 'Recipe', type: 'Image', when: 'Last week' },
    { who: 'Cohort 41 - Nextleap', what: 'Video', type: 'Video', when: 'Last week', chatName: 'Cohort 41 - Nextleap', isGroup: true },
  ],
};

const RESULTS_MAP: Record<string, SearchResult[]> = {
  // Liki results
  'Liki ⭐-Invoice-PDF-Last Tuesday': [
    {
      preview: '[PDF: November Invoice.pdf] - 245 KB',
      chatName: 'Liki ⭐',
      confidence: 'High confidence match',
      type: 'PDF',
      when: 'Last Tuesday',
    },
  ],
  'Liki ⭐-Recipe-Image-Last month': [
    {
      preview: '[Image: Brownie Recipe Screenshot]',
      chatName: 'Liki ⭐',
      confidence: 'High confidence match',
      type: 'Image',
      when: 'Last month',
    },
  ],
  'Liki ⭐-Address-Text-2 weeks ago': [
    {
      preview: 'Here is the new office address for tomorrow',
      chatName: 'Liki ⭐',
      confidence: 'High confidence match',
      type: 'Text',
      when: '2 weeks ago',
    },
  ],
  
  // Papa results
  'Papa-Photo-Image-Today': [
    {
      preview: '[Image: Family photo at the park]',
      chatName: 'Papa',
      confidence: 'High confidence match',
      type: 'Image',
      when: 'Today',
    },
  ],
  'Papa-Address-Text-Yesterday': [
    {
      preview: 'The new address is 123 Main Street, near the mall',
      chatName: 'Papa',
      confidence: 'High confidence match',
      type: 'Text',
      when: 'Yesterday',
    },
  ],
  'Papa-Recipe-Image-Last week': [
    {
      preview: '[Image: Traditional curry recipe]',
      chatName: 'Papa',
      confidence: 'High confidence match',
      type: 'Image',
      when: 'Last week',
    },
  ],
  
  // My Number results
  'My Number (You)-Photos-Image-Today': [
    {
      preview: '[Images: 2 photos shared]',
      chatName: 'My Number (You)',
      confidence: 'High confidence match',
      type: 'Image',
      when: 'Today',
    },
  ],
  'My Number (You)-Document-PDF-Yesterday': [
    {
      preview: '[PDF: Project_Report.pdf] - 1.2 MB',
      chatName: 'My Number (You)',
      confidence: 'High confidence match',
      type: 'PDF',
      when: 'Yesterday',
    },
  ],
  
  // Cohort results
  'Cohort 41 - Nextleap-Discussion-Text-Today': [
    {
      preview: 'Hello guys, just wanted to discuss the upcoming project deadline',
      chatName: 'Cohort 41 - Nextleap',
      confidence: 'High confidence match',
      type: 'Text',
      when: 'Today',
    },
  ],
  'Cohort 41 - Nextleap-Assignment-PDF-Yesterday': [
    {
      preview: '[PDF: Assignment_3_Requirements.pdf] - 856 KB',
      chatName: 'Cohort 41 - Nextleap',
      confidence: 'High confidence match',
      type: 'PDF',
      when: 'Yesterday',
    },
  ],
  'Cohort 41 - Nextleap-Video-Video-Last week': [
    {
      preview: '[Video: Lecture recording - Product Management] - 45:32',
      chatName: 'Cohort 41 - Nextleap',
      confidence: 'High confidence match',
      type: 'Video',
      when: 'Last week',
    },
  ],
  
  // NextLeap PMF results
  'NextLeap- PMF Grad Project-Discussion-Text-Today': [
    {
      preview: 'Hey I can help with the market research part',
      chatName: 'NextLeap- PMF Grad Project',
      confidence: 'High confidence match',
      type: 'Text',
      when: 'Today',
    },
  ],
  'NextLeap- PMF Grad Project-Project Plan-PDF-Yesterday': [
    {
      preview: '[PDF: PMF_Project_Timeline.pdf] - 2.1 MB',
      chatName: 'NextLeap- PMF Grad Project',
      confidence: 'High confidence match',
      type: 'PDF',
      when: 'Yesterday',
    },
  ],
  
  // Craze By Caze results
  'Craze By Caze💪-Schedule-Text-Today': [
    {
      preview: 'Sanil Sir Caze: Date: 27-12-2025 Name: Morning workout session',
      chatName: 'Craze By Caze💪',
      confidence: 'High confidence match',
      type: 'Text',
      when: 'Today',
    },
  ],
  'Craze By Caze💪-Workout Video-Video-Yesterday': [
    {
      preview: '[Video: HIIT Workout Session] - 25:15',
      chatName: 'Craze By Caze💪',
      confidence: 'High confidence match',
      type: 'Video',
      when: 'Yesterday',
    },
  ],
  
  // Thippu results
  'Thippu Caze-Reaction-Text-Today': [
    {
      preview: 'You reacted 😂 to "Please don\'t take calls during the meeting"',
      chatName: 'Thippu Caze',
      confidence: 'High confidence match',
      type: 'Text',
      when: 'Today',
    },
  ],
  'Thippu Caze-Photo-Image-Yesterday': [
    {
      preview: '[Image: Funny meme about deadlines]',
      chatName: 'Thippu Caze',
      confidence: 'High confidence match',
      type: 'Image',
      when: 'Yesterday',
    },
  ],
  
  // Phone number results
  '+91 96895 86592-Survey-Text-Today': [
    {
      preview: 'Hi! I just filled out your survey, would you mind checking it?',
      chatName: '+91 96895 86592',
      confidence: 'High confidence match',
      type: 'Text',
      when: 'Today',
    },
  ],
  '+91 96895 86592-Form-Link-Yesterday': [
    {
      preview: '[Link: Customer Feedback Form] - forms.google.com',
      chatName: '+91 96895 86592',
      confidence: 'High confidence match',
      type: 'Link',
      when: 'Yesterday',
    },
  ],
};

interface SmartRecallSearchProps {
  onBack: () => void;
  onNavigateToMessage: (chatName: string, isGroup: boolean) => void;
}

export default function SmartRecallSearch({ onBack, onNavigateToMessage }: SmartRecallSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSuggestion, setSelectedSuggestion] = useState<SearchSuggestion | null>(null);

  const suggestions = searchQuery.toLowerCase() in SUGGESTIONS_MAP
    ? SUGGESTIONS_MAP[searchQuery.toLowerCase()]
    : [];

  const results = selectedSuggestion
    ? RESULTS_MAP[`${selectedSuggestion.who}-${selectedSuggestion.what}-${selectedSuggestion.type}-${selectedSuggestion.when}`] || []
    : [];

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setSelectedSuggestion(suggestion);
  };

  const handleResultClick = (result: SearchResult) => {
    onNavigateToMessage(result.chatName, false);
  };

  const showFailureState = selectedSuggestion && results.length === 0;

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="bg-green-600 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => {
            if (selectedSuggestion) {
              setSelectedSuggestion(null);
            } else {
              onBack();
            }
          }}
          className="text-white"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSelectedSuggestion(null);
            }}
            placeholder="Search by who, what, or when…"
            className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSuggestion(null);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!selectedSuggestion && suggestions.length > 0 && (
          <div className="p-2">
            <p className="text-xs text-gray-500 px-3 py-2">Suggestions</p>
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left bg-white hover:bg-gray-50 active:bg-gray-100 rounded-lg p-4 mb-2 border border-gray-200"
              >
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-gray-900">{suggestion.who}</span>
                  <span className="text-gray-400">—</span>
                  <span className="text-gray-700">{suggestion.what}</span>
                  <span className="text-gray-400">—</span>
                  <span className="text-gray-500">{suggestion.type}</span>
                  {suggestion.chatName && (
                    <>
                      <span className="text-gray-400">—</span>
                      <span className="text-gray-500 text-xs">{suggestion.chatName}</span>
                    </>
                  )}
                  <span className="text-gray-400">—</span>
                  <span className="text-gray-500 text-xs">{suggestion.when}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {selectedSuggestion && results.length > 0 && (
          <div className="p-2">
            <p className="text-xs text-gray-500 px-3 py-2">Results</p>
            {results.map((result, index) => (
              <button
                key={index}
                onClick={() => handleResultClick(result)}
                className="w-full text-left bg-white hover:bg-gray-50 active:bg-gray-100 rounded-lg p-4 mb-2 border border-gray-200"
              >
                <p className="text-sm text-gray-900 mb-2">{result.preview}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="font-medium">{result.chatName}</span>
                  <span>·</span>
                  <span>{result.when}</span>
                </div>
                <p className="text-xs text-green-600 mt-2">{result.confidence}</p>
              </button>
            ))}
            <p className="text-xs text-gray-500 text-center mt-4">
              Showing top {results.length} result{results.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {showFailureState && (
          <div className="p-6 text-center">
            <p className="text-sm text-gray-600 mb-6">
              Couldn't find an exact match. Want to broaden the search?
            </p>
            <div className="space-y-2">
              <button className="w-full py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Remove time
              </button>
              <button className="w-full py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Search all media
              </button>
              <button className="w-full py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Search all chats
              </button>
            </div>
          </div>
        )}

        {!selectedSuggestion && searchQuery && suggestions.length === 0 && (
          <div className="p-6 text-center">
            <p className="text-sm text-gray-500">No suggestions found</p>
            <p className="text-xs text-gray-400 mt-2">Try searching by who sent it, what it was, or when</p>
          </div>
        )}

        {!searchQuery && (
          <div className="p-6 text-center">
            <p className="text-sm text-gray-500 mb-4">Search by who, what, or when</p>
            <div className="space-y-2 text-xs text-gray-400">
              <p><strong>Try searching:</strong></p>
              <p>• "Papa photo" or "Liki invoice"</p>
              <p>• "recipe" or "address"</p>
              <p>• "today" or "yesterday"</p>
              <p>• "cohort assignment" or "nextleap"</p>
              <p>• "video" or "document"</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
