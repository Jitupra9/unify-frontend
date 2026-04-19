import React, { memo, useState } from "react";
import { Award, Flag, Plus, X, Loader } from "lucide-react";

// Demo user data (you can replace this with actual user data)
const DEMO_USER = {
  _id: "user123",
  Skills: [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "UI/UX Design",
    "Team Leadership",
  ],
};

function ProfileSkills() {
  const [skills, setSkills] = useState(DEMO_USER.Skills);
  const [newSkill, setNewSkill] = useState("");
  const [loading, setLoading] = useState({
    add: false,
    remove: null,
  });
  const [showSkillInput, setShowSkillInput] = useState(false);

  const addSkills = async () => {
    if (!newSkill.trim()) return;

    setLoading({ ...loading, add: true });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const skillsToAdd = newSkill
      .split(",")
      .map((skill) => skill.trim())
      .filter((skill) => skill.length > 0 && !skills.includes(skill));

    if (skillsToAdd.length > 0) {
      const updatedSkills = [...skills, ...skillsToAdd];
      setSkills(updatedSkills);
      toast.success(`Added ${skillsToAdd.length} skill(s) successfully!`);
    } else {
      toast.error("Skills already exist or invalid input");
    }

    setNewSkill("");
    setShowSkillInput(false);
    setLoading({ ...loading, add: false });
  };

  const removeSkill = async (skillToRemove: any) => {
    setLoading({ ...loading, remove: skillToRemove });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const updatedSkills = skills.filter((skill) => skill !== skillToRemove);
    setSkills(updatedSkills);
    toast.success(`Removed "${skillToRemove}" successfully!`);

    setLoading({ ...loading, remove: null });
  };

  const handleKeyPress = (e: any) => {
    if (e.key === "Enter") {
      addSkills();
    }
  };

  const toast = {
    success: (msg: any) => alert(`✅ Success: ${msg}`),
    error: (msg: any) => alert(`❌ Error: ${msg}`),
  };

  return (
    <div className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 mb-5">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-3 font-semibold text-gray-800 dark:text-gray-200">
          <Flag className="w-5 h-5 text-purple-500" />
          Skills & Expertise
        </h3>
        <button
          onClick={() => setShowSkillInput(!showSkillInput)}
          disabled={loading.add}
          className="p-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full disabled:opacity-50 transition-colors"
          title="Add new skills"
        >
          {loading.add ? (
            <Loader className="w-4 h-4 animate-spin text-blue-500" />
          ) : (
            <Plus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          )}
        </button>
      </div>

      {showSkillInput && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="space-y-3">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., JavaScript, React, Node.js"
              className="w-full px-3 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading.add}
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  setNewSkill("");
                  setShowSkillInput(false);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                disabled={loading.add}
              >
                Cancel
              </button>
              <button
                onClick={addSkills}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading.add || !newSkill.trim()}
              >
                {loading.add ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Add Skills
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <span className="inline-block w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded-full text-center text-[10px] leading-4">
                💡
              </span>
              Separate multiple skills with commas (e.g., JavaScript, React,
              Node.js)
            </p>
          </div>
        </div>
      )}

      {skills.length > 0 ? (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="group flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full text-sm border border-blue-100 dark:border-blue-800/50 hover:shadow-sm transition-all"
              >
                <Award className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="ml-1 text-blue-400 hover:text-red-500 dark:text-blue-500 dark:hover:text-red-400 transition-colors"
                  disabled={loading.remove === skill}
                  title={`Remove ${skill}`}
                >
                  {loading.remove === skill ? (
                    <Loader className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <X className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
                  )}
                </button>
              </span>
            ))}
          </div>

          {!showSkillInput && (
            <button
              onClick={() => setShowSkillInput(true)}
              className="mt-4 text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1.5 font-medium transition-colors"
              disabled={loading.add}
            >
              <Plus className="w-4 h-4" />
              Add more skills
            </button>
          )}
        </div>
      ) : (
        <div className="mt-6 text-center py-8 px-4 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/20">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Award className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
          </div>
          <h4 className="text-base font-semibold text-gray-700 dark:text-gray-300">
            No skills added yet
          </h4>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
            Showcase your expertise by adding relevant skills to stand out
          </p>
          <button
            onClick={() => setShowSkillInput(true)}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-medium rounded-lg transition-all shadow-sm hover:shadow"
          >
            <Plus className="w-4 h-4" />
            Add your first skill
          </button>
        </div>
      )}

      {/* Skills counter */}
      {skills.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            {skills.length} skill{skills.length !== 1 ? "s" : ""} added
          </span>
          <span className="text-blue-500 dark:text-blue-400">
            Max 20 skills
          </span>
        </div>
      )}
    </div>
  );
}

export default memo(ProfileSkills);
