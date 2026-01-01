import { useState } from 'react';
import { ArrowLeft, Edit3, X, Plus } from 'lucide-react';

interface GroupChatInfoProps {
  groupName: string;
  onBack: () => void;
}

export default function GroupChatInfo({ groupName, onBack }: GroupChatInfoProps) {
  const [tags, setTags] = useState(['Product', 'Assignments', 'Learning']);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [tagInput, setTagInput] = useState('');

  const handleAddTag = () => {
    if (tagInput.trim()) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
      setIsAddingTag(false);
    }
  };

  const handleEditTag = (index: number) => {
    if (tagInput.trim()) {
      const newTags = [...tags];
      newTags[index] = tagInput.trim();
      setTags(newTags);
      setTagInput('');
      setEditingIndex(null);
    }
  };

  const handleDeleteTag = (index: number) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setTagInput(tags[index]);
    setIsAddingTag(false);
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      <div className="bg-green-600 px-4 py-3 flex items-center gap-3">
        <button onClick={onBack} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-white text-lg font-medium">Group info</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="bg-white mb-2 text-center py-6">
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-5xl mx-auto mb-3">
            👥
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-1">{groupName}</h2>
          <p className="text-sm text-gray-600 px-6">Group · 24 participants</p>
        </div>

        <div className="bg-white mb-2 px-4 py-4">
          <h3 className="text-xs text-gray-500 mb-2">Group description</h3>
          <p className="text-sm text-gray-900">Product discussions and assignments</p>
        </div>

        <div className="bg-white mb-2 px-4 py-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm text-gray-600">Chat Tags</h3>
          </div>
          <p className="text-xs text-gray-500 mb-3">
            Tags suggested from group description. Editable anytime.
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <div key={index}>
                {editingIndex === index ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleEditTag(index);
                        if (e.key === 'Escape') {
                          setEditingIndex(null);
                          setTagInput('');
                        }
                      }}
                      className="px-3 py-1.5 text-sm border-2 border-green-500 rounded-full outline-none"
                      autoFocus
                    />
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-green-500 text-green-700 rounded-full text-sm">
                    <span>{tag}</span>
                    <button
                      onClick={() => startEditing(index)}
                      className="hover:bg-green-50 rounded p-0.5"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteTag(index)}
                      className="hover:bg-green-50 rounded p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {isAddingTag ? (
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddTag();
                  if (e.key === 'Escape') {
                    setIsAddingTag(false);
                    setTagInput('');
                  }
                }}
                placeholder="Add tag"
                className="px-3 py-1.5 text-sm border-2 border-green-500 rounded-full outline-none"
                autoFocus
              />
            ) : (
              <button
                onClick={() => {
                  setIsAddingTag(true);
                  setEditingIndex(null);
                  setTagInput('');
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 border-2 border-gray-300 text-gray-600 rounded-full text-sm hover:border-green-500 hover:text-green-600"
              >
                <Plus className="w-3 h-3" />
                <span>Add tag</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
