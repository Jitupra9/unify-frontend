import React, { memo, useState } from "react";
import {
  Pencil,
  User,
  Mail,
  Loader,
  Phone,
  Globe,
  MapPin,
  Info,
  Save,
  X,
  Briefcase,
} from "lucide-react";

interface FormData {
  FirstName: string;
  LastName: string;
  Gender: string;
  PhoneNo: string;
  SecondaryEmail: string;
  Company: string;
  Location: string;
  Role: string;
  About: string;
}

interface PersonalinfoProps {
  Isedit?: boolean;
  setIsedit?: (value: boolean) => void;
}

const Personalinfo: React.FC<PersonalinfoProps> = memo(
  ({ Isedit = false, setIsedit }) => {
    const [loading, setLoading] = useState<{
      loading: boolean;
      loadingName: string;
    }>({
      loading: false,
      loadingName: "",
    });

    // Demo form data
    const [formData, setFormData] = useState<FormData>({
      FirstName: "Alex",
      LastName: "Chen",
      Gender: "Male",
      PhoneNo: "+1 (555) 123-4567",
      SecondaryEmail: "alex.chen@personal.com",
      Company: "Tech Corp",
      Location: "Los Angeles, CA",
      Role: "Senior Developer & Photographer",
      About:
        "📸 Photography enthusiast | ✈️ Travel blogger | 🌿 Nature lover | Building amazing web experiences during the day, capturing moments around the world on weekends. Passionate about creating beautiful things both in code and in photos.",
    });

    const [tempData] = useState<FormData>(formData);
    const [isEditing, setIsEditing] = useState<boolean>(Isedit);

    const handleInputChange = (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
      setLoading({ loading: true, loadingName: "saving" });

      // Simulate API call
      setTimeout(() => {
        setLoading({ loading: false, loadingName: "" });
        setIsEditing(false);
        if (setIsedit) setIsedit(false);
        alert("Profile updated successfully!");
      }, 1500);
    };

    const handleCancel = () => {
      setFormData(tempData);
      setIsEditing(false);
      if (setIsedit) setIsedit(false);
    };

    return (
      <div className="space-y-8 bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-blue-400 dark:text-blue-400 flex items-center gap-2">
              <div className="bg-gray-800 rounded-full p-1">
                <User className="w-6 h-6 text-pink-500" />
              </div>
              Personal Information
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              {isEditing
                ? "Edit your personal details"
                : "View your personal details"}
            </p>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-linear-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105"
            >
              <Pencil className="w-4 h-4" />
              <span className="hidden sm:inline-block">Edit Profile</span>
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                disabled={loading.loading}
                onClick={handleSave}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm
                ${
                  loading.loading
                    ? "bg-green-400 cursor-not-allowed"
                    : "bg-linear-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 transform hover:scale-105"
                }
                text-white transition-all`}
              >
                {loading.loadingName === "saving" && loading.loading ? (
                  <div className="flex items-center gap-2">
                    <Loader className="w-4 h-4 animate-spin" />
                    Saving...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save <span className="hidden sm:inline-block">Changes</span>
                  </div>
                )}
              </button>
              <button
                onClick={handleCancel}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-linear-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline-block">Cancel</span>
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-purple-500" />
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="firstName"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  First name
                </label>
                <div className="relative">
                  <input
                    id="firstName"
                    className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                    type="text"
                    name="FirstName"
                    value={formData.FirstName}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="lastName"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                  type="text"
                  name="LastName"
                  value={formData.LastName}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="gender"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Gender
                </label>
                <select
                  id="gender"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-500" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="phoneNo"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1"
                >
                  <Phone className="w-4 h-4 text-green-500" />
                  Phone number
                </label>
                <input
                  id="phoneNo"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                  type="tel"
                  name="PhoneNo"
                  value={formData.PhoneNo}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="secondaryEmail"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1"
                >
                  <Mail className="w-4 h-4 text-blue-400" />
                  Secondary email
                </label>
                <input
                  id="secondaryEmail"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                  type="email"
                  name="SecondaryEmail"
                  value={formData.SecondaryEmail}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                  placeholder="Enter the secondary email"
                />
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-teal-500" />
              Additional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="Company"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1"
                >
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  Company
                </label>
                <input
                  id="Company"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                  type="text"
                  name="Company"
                  placeholder="Enter the company"
                  value={formData.Company}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="location"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1"
                >
                  <MapPin className="w-4 h-4 text-red-500" />
                  Location
                </label>
                <input
                  id="location"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                  type="text"
                  name="Location"
                  value={formData.Location}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="role"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Role
                </label>
                <input
                  id="role"
                  className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300"
                  type="text"
                  name="Role"
                  placeholder="Enter Your Profession"
                  value={formData.Role}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-amber-500" />
              About
            </h3>
            <div className="space-y-2">
              <label
                htmlFor="about"
                className="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Tell us about yourself
              </label>
              <textarea
                id="about"
                className="w-full bg-gray-50 dark:bg-gray-800 outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700 transition-colors"
                name="About"
                placeholder="Enter the About"
                rows={4}
                value={formData.About}
                onChange={handleInputChange}
                readOnly={!isEditing}
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

Personalinfo.displayName = "Personalinfo";

export default Personalinfo;
