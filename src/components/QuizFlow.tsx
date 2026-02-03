import React, { useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";

interface QuizFlowProps {
  onComplete?: (userData: any) => void;
}

const QuizFlow = ({ onComplete = () => {} }: QuizFlowProps) => {
  const [step, setStep] = useState(1);
  const [showThankYou, setShowThankYou] = useState(false);
  const [userData, setUserData] = useState({
    // User Type
    userType: "caregiver",

    // Client Information (for caregivers)
    clientName: "",
    clientAge: "",
    clientSex: "",
    clientHeight: "",
    clientWeight: "",
    relationship: "",

    // Personal Information
    nickname: "",
    age: "",
    sex: "",
    height: "",
    weight: "",

    // Current Activity Level
    activityLevel: "",

    // Health Conditions (Simplified)
    healthConditions: {
      diabetes: false,
      heartDisease: false,
      highBloodPressure: false,
      osteoporosis: false,
      parkinsons: false,
      stroke: false,
      arthritis: false,
      dementia: false,
      none: false,
    },

    // Pain and Mobility
    painAreas: {
      knees: false,
      hips: false,
      back: false,
      shoulders: false,
      neck: false,
      balanceIssues: false,
      fallHistory: false,
      none: false,
    },

    // Exercise Preferences
    exercisePreferences: {
      walking: false,
      stretching: false,
      taiChi: false,
      strengthening: false,
      cardio: false,
      balance: false,
      dancing: false,
      seatedWorkouts: false,
    },

    // Equipment Availability
    equipment: {
      sturdyChair: false,
      resistanceBands: false,
      lightWeights: false,
      stepOrStairs: false,
      none: false,
    },

    // Mobility Aids
    mobilityAids: {
      wheelchair: false,
      walker: false,
      cane: false,
      none: false,
    },

    // Preferences
    energyLevel: "",
    preferredTime: "",

    // Goals
    strideGoals: {
      jointMobility: false,
      balance: false,
      cognition: false,
    },

    // Hobbies and Interests
    hobbiesInterests: "",

    // Aspirations and Timeline
    shortTermAspiration: "",
    longTermAspiration: "",

    // Special Considerations
    specialConsiderations: "",
  });

  const totalSteps = userData.userType === "caregiver" ? 10 : 9;
  const progress = (step / totalSteps) * 100;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleRadioChange = (name: string, value: string) => {
    setUserData({ ...userData, [name]: value });
  };

  const handleCheckboxChange = (
    category: string,
    name: string,
    checked: boolean,
  ) => {
    setUserData({
      ...userData,
      [category]: {
        ...userData[category as keyof typeof userData],
        [name]: checked,
      },
    });
  };

  const handleNestedInputChange = (
    category: string,
    name: string,
    value: string,
  ) => {
    setUserData({
      ...userData,
      [category]: {
        ...userData[category as keyof typeof userData],
        [name]: value,
      },
    });
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    } else {
      setShowThankYou(true);
      window.scrollTo(0, 0);
    }
  };

  const handleComplete = () => {
    onComplete(userData);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-background">
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">
            Stride Wellness Quiz
          </CardTitle>
          <CardDescription className="text-xl text-center">
            Let's personalize your movement routine
          </CardDescription>
          <div className="mt-6">
            <div className="flex justify-between text-lg mb-2">
              <span>
                Step {step} of {totalSteps}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          {showThankYou && (
            <div className="space-y-8 text-center">
              <div className="space-y-6">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-4xl font-bold text-green-700 mb-4">
                  Welcome to Your Stride Journey!
                </h2>

                {/* Main Impact Message */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-8 max-w-4xl mx-auto">
                  <div className="text-3xl mb-4">🌟</div>
                  <h3 className="text-2xl font-bold text-blue-800 mb-4">
                    The Power of Small Steps, Big Results
                  </h3>
                  <p className="text-xl text-blue-700 leading-relaxed mb-6">
                    You've just taken the most important step toward
                    transforming your daily life. Stride isn't just about
                    exercise — it's about unlocking the incredible power of
                    compounding wellness.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl mb-2">💪</div>
                      <h4 className="font-semibold text-blue-800 mb-2">
                        Week 1-2
                      </h4>
                      <p className="text-sm text-blue-600">
                        Feel more energized and confident in daily movements
                      </p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl mb-2">🚀</div>
                      <h4 className="font-semibold text-blue-800 mb-2">
                        Month 1-2
                      </h4>
                      <p className="text-sm text-blue-600">
                        Notice improved balance, flexibility, and mental
                        sharpness
                      </p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl mb-2">🏆</div>
                      <h4 className="font-semibold text-blue-800 mb-2">
                        Month 3+
                      </h4>
                      <p className="text-sm text-blue-600">
                        Experience lasting independence and vitality
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compounding Effect Explanation */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-8 max-w-4xl mx-auto">
                  <div className="text-3xl mb-4">📈</div>
                  <h3 className="text-2xl font-bold text-green-800 mb-4">
                    Why 1-3 Minutes Changes Everything
                  </h3>
                  <p className="text-lg text-green-700 leading-relaxed mb-4">
                    Just like compound interest grows your savings, these tiny
                    daily movements compound into remarkable health gains. Each
                    2-minute Stride session:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div className="flex items-start space-x-3">
                      <span className="text-green-600 text-xl">✓</span>
                      <span className="text-green-700">
                        Strengthens muscles and improves circulation
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-green-600 text-xl">✓</span>
                      <span className="text-green-700">
                        Enhances balance and prevents falls
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-green-600 text-xl">✓</span>
                      <span className="text-green-700">
                        Boosts cognitive function and mood
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-green-600 text-xl">✓</span>
                      <span className="text-green-700">
                        Builds confidence for daily activities
                      </span>
                    </div>
                  </div>
                </div>

                {/* Personal Promise */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-8 max-w-4xl mx-auto">
                  <div className="text-3xl mb-4">💝</div>
                  <h3 className="text-2xl font-bold text-purple-800 mb-4">
                    Your Personalized Stride Promise
                  </h3>
                  <p className="text-lg text-purple-700 leading-relaxed mb-4">
                    Based on your unique answers, we're creating exercises that
                    feel like they were designed just for you. No generic
                    workouts — every movement respects your abilities, addresses
                    your specific needs, and connects to what you love most.
                  </p>
                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <p className="text-purple-800 font-semibold text-lg">
                      "Small, consistent actions create extraordinary
                      transformations. Your Stride journey starts now."
                    </p>
                  </div>
                </div>

                {/* Small motivational text bubble */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto mb-6">
                  <p className="text-blue-800 font-medium text-center">
                    🌟 Small, consistent actions create extraordinary
                    transformations. Your personalized Stride journey starts
                    now!
                  </p>
                </div>

                {/* Loading State */}
                <div className="flex items-center justify-center space-x-3 text-xl text-gray-700 mt-8">
                  <span className="animate-spin text-2xl">⚙️</span>
                  <span className="font-medium">
                    Creating your personalized wellness plan...
                  </span>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-lg font-semibold text-gray-800 mb-2">
                    © 2025 Stride Health - Wellness App
                  </p>
                  <p className="text-base text-gray-600">
                    Empowering independence through micro-movements, one stride
                    at a time.
                  </p>
                </div>
              </div>
            </div>
          )}

          {!showThankYou && step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">Welcome to Stride</h2>
              <p className="text-lg">
                First, let us know who is using the platform today.
              </p>

              <div className="space-y-4">
                <RadioGroup
                  value={userData.userType}
                  onValueChange={(value) =>
                    handleRadioChange("userType", value)
                  }
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <RadioGroupItem
                      value="older-adult"
                      id="older-adult"
                      className="h-6 w-6"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="older-adult"
                        className="text-lg font-medium cursor-pointer"
                      >
                        I am an older adult looking for personalized movement
                        routines
                      </Label>
                      <p className="text-base text-gray-600 mt-1">
                        Get safe, gentle exercises tailored to your needs and
                        abilities
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <RadioGroupItem
                      value="caregiver"
                      id="caregiver"
                      className="h-6 w-6"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="caregiver"
                        className="text-lg font-medium cursor-pointer"
                      >
                        I am a caregiver helping someone with their wellness
                        routine
                      </Label>
                      <p className="text-base text-gray-600 mt-1">
                        Manage client profiles, track progress, and coordinate
                        care plans
                      </p>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {!showThankYou && step === 2 && userData.userType === "caregiver" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">Create Client Profile</h2>
              <p className="text-lg">
                Let's create a profile for the person you're helping with their
                wellness routine.
              </p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="clientName" className="text-lg">
                    Client's Name
                  </Label>
                  <Input
                    id="clientName"
                    name="clientName"
                    value={userData.clientName}
                    onChange={handleInputChange}
                    placeholder="Enter client's full name"
                    className="text-lg p-6"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="clientAge" className="text-lg">
                    Client's Age
                  </Label>
                  <Input
                    id="clientAge"
                    name="clientAge"
                    value={userData.clientAge}
                    onChange={handleInputChange}
                    placeholder="Enter client's age"
                    className="text-lg p-6"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-lg">Client's Sex</Label>
                  <RadioGroup
                    value={userData.clientSex}
                    onValueChange={(value) =>
                      handleRadioChange("clientSex", value)
                    }
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="male"
                        id="client-male"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="client-male" className="text-lg">
                        Male
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="female"
                        id="client-female"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="client-female" className="text-lg">
                        Female
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="other"
                        id="client-other-sex"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="client-other-sex" className="text-lg">
                        Prefer not to say
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="clientHeight" className="text-lg">
                      Client's Height (in inches or cm)
                    </Label>
                    <Input
                      id="clientHeight"
                      name="clientHeight"
                      value={userData.clientHeight}
                      onChange={handleInputChange}
                      placeholder="Enter client's height"
                      className="text-lg p-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="clientWeight" className="text-lg">
                      Client's Weight (in pounds or kg)
                    </Label>
                    <Input
                      id="clientWeight"
                      name="clientWeight"
                      value={userData.clientWeight}
                      onChange={handleInputChange}
                      placeholder="Enter client's weight"
                      className="text-lg p-6"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-lg">Your Relationship to Client</Label>
                  <RadioGroup
                    value={userData.relationship}
                    onValueChange={(value) =>
                      handleRadioChange("relationship", value)
                    }
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="family"
                        id="family"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="family" className="text-lg">
                        Family Member (Adult Child, Spouse, etc.)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="psw"
                        id="psw"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="psw" className="text-lg">
                        Personal Support Worker (PSW)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="nurse"
                        id="nurse"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="nurse" className="text-lg">
                        Nurse or Healthcare Professional
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="physiotherapist"
                        id="physiotherapist"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="physiotherapist" className="text-lg">
                        Physiotherapist
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="other"
                        id="other-relationship"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="other-relationship" className="text-lg">
                        Other
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          )}

          {!showThankYou &&
            step === 9 &&
            userData.userType === "older-adult" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Personal Information</h2>
                <p className="text-lg">
                  Let's start with some basic information about you.
                </p>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nickname" className="text-lg">
                      Nickname (What would you like us to call you?)
                    </Label>
                    <Input
                      id="nickname"
                      name="nickname"
                      value={userData.nickname}
                      onChange={handleInputChange}
                      placeholder="Enter your preferred nickname"
                      className="text-lg p-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-lg">
                      Age
                    </Label>
                    <Input
                      id="age"
                      name="age"
                      value={userData.age}
                      onChange={handleInputChange}
                      placeholder="Enter your age"
                      className="text-lg p-6"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-lg">Sex</Label>
                    <RadioGroup
                      value={userData.sex}
                      onValueChange={(value) => handleRadioChange("sex", value)}
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="male"
                          id="male"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="male" className="text-lg">
                          Male
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="female"
                          id="female"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="female" className="text-lg">
                          Female
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="other"
                          id="other-sex"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="other-sex" className="text-lg">
                          Prefer not to say
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="height" className="text-lg">
                        Height (in inches or cm)
                      </Label>
                      <Input
                        id="height"
                        name="height"
                        value={userData.height}
                        onChange={handleInputChange}
                        placeholder="Enter your height"
                        className="text-lg p-6"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="weight" className="text-lg">
                        Weight (in pounds or kg)
                      </Label>
                      <Input
                        id="weight"
                        name="weight"
                        value={userData.weight}
                        onChange={handleInputChange}
                        placeholder="Enter your weight"
                        className="text-lg p-6"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

          {!showThankYou &&
            step === 10 &&
            userData.userType === "caregiver" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Your Information</h2>
                <p className="text-lg">
                  Now let's get some basic information about you as the
                  caregiver.
                </p>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nickname" className="text-lg">
                      Your Nickname (What would you like us to call you?)
                    </Label>
                    <Input
                      id="nickname"
                      name="nickname"
                      value={userData.nickname}
                      onChange={handleInputChange}
                      placeholder="Enter your preferred nickname"
                      className="text-lg p-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-lg">
                      Your Age
                    </Label>
                    <Input
                      id="age"
                      name="age"
                      value={userData.age}
                      onChange={handleInputChange}
                      placeholder="Enter your age"
                      className="text-lg p-6"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-lg">Your Sex</Label>
                    <RadioGroup
                      value={userData.sex}
                      onValueChange={(value) => handleRadioChange("sex", value)}
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="male"
                          id="male"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="male" className="text-lg">
                          Male
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="female"
                          id="female"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="female" className="text-lg">
                          Female
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="other"
                          id="other-sex"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="other-sex" className="text-lg">
                          Prefer not to say
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            )}

          {!showThankYou &&
            ((step === 3 && userData.userType === "caregiver") ||
              (step === 2 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">
                  Current Activity Level
                </h2>
                <p className="text-lg">
                  {userData.userType === "caregiver"
                    ? "How often does your client currently do physical activity?"
                    : "How often do you currently do physical activity?"}
                </p>

                <div className="space-y-4">
                  <RadioGroup
                    value={userData.activityLevel}
                    onValueChange={(value) =>
                      handleRadioChange("activityLevel", value)
                    }
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="rarely"
                        id="rarely"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="rarely" className="text-lg">
                        Rarely or Never
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="1-2times"
                        id="1-2times"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="1-2times" className="text-lg">
                        1–2 times per week
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="3plus"
                        id="3plus"
                        className="h-6 w-6"
                      />
                      <Label htmlFor="3plus" className="text-lg">
                        3+ times per week
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            )}

          {!showThankYou &&
            ((step === 4 && userData.userType === "caregiver") ||
              (step === 3 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Health Conditions</h2>
                <p className="text-lg">
                  {userData.userType === "caregiver"
                    ? "Please select any health conditions your client has (select all that apply)."
                    : "Please select any health conditions you have (select all that apply)."}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="none"
                      checked={userData.healthConditions.none}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "none",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="none" className="text-lg font-medium">
                      None of the above
                    </Label>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="diabetes"
                      checked={userData.healthConditions.diabetes}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "diabetes",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="diabetes" className="text-lg">
                      Diabetes
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="heartDisease"
                      checked={userData.healthConditions.heartDisease}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "heartDisease",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="heartDisease" className="text-lg">
                      Heart Disease
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="highBloodPressure"
                      checked={userData.healthConditions.highBloodPressure}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "highBloodPressure",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="highBloodPressure" className="text-lg">
                      High Blood Pressure
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="osteoporosis"
                      checked={userData.healthConditions.osteoporosis}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "osteoporosis",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="osteoporosis" className="text-lg">
                      Osteoporosis
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="arthritis"
                      checked={userData.healthConditions.arthritis}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "arthritis",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="arthritis" className="text-lg">
                      Arthritis
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="parkinsons"
                      checked={userData.healthConditions.parkinsons}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "parkinsons",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="parkinsons" className="text-lg">
                      Parkinson's Disease
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="stroke"
                      checked={userData.healthConditions.stroke}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "stroke",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="stroke" className="text-lg">
                      Stroke
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="dementia"
                      checked={userData.healthConditions.dementia}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "healthConditions",
                          "dementia",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="dementia" className="text-lg">
                      Dementia
                    </Label>
                  </div>
                </div>
              </div>
            )}

          {!showThankYou &&
            ((step === 5 && userData.userType === "caregiver") ||
              (step === 4 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">
                  Pain & Mobility Areas
                </h2>
                <p className="text-lg">
                  {userData.userType === "caregiver"
                    ? "Does your client experience any pain or discomfort when moving or exercising? Select all areas that apply."
                    : "Do you experience any pain or discomfort when moving or exercising? Select all areas that apply."}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="noPain"
                      checked={userData.painAreas.none}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "none",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="noPain" className="text-lg font-medium">
                      No pain or discomfort
                    </Label>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="knees"
                      checked={userData.painAreas.knees}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "knees",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="knees" className="text-lg">
                      Knees
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="hips"
                      checked={userData.painAreas.hips}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "hips",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="hips" className="text-lg">
                      Hips
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="back"
                      checked={userData.painAreas.back}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "back",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="back" className="text-lg">
                      Back
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="shoulders"
                      checked={userData.painAreas.shoulders}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "shoulders",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="shoulders" className="text-lg">
                      Shoulders
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="neck"
                      checked={userData.painAreas.neck}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "neck",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="neck" className="text-lg">
                      Neck
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="balanceIssues"
                      checked={userData.painAreas.balanceIssues}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "balanceIssues",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="balanceIssues" className="text-lg">
                      Balance Problems
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="fallHistory"
                      checked={userData.painAreas.fallHistory}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "painAreas",
                          "fallHistory",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="fallHistory" className="text-lg">
                      History of Falls
                    </Label>
                  </div>
                </div>
              </div>
            )}

          {!showThankYou &&
            ((step === 6 && userData.userType === "caregiver") ||
              (step === 5 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Exercise Preferences</h2>
                <p className="text-lg">
                  {userData.userType === "caregiver"
                    ? "What types of exercise does your client enjoy or would like to try? Select all that apply."
                    : "What types of exercise do you enjoy or would like to try? Select all that apply."}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="walking"
                      checked={userData.exercisePreferences.walking}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "walking",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="walking" className="text-lg">
                      Walking
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="stretching"
                      checked={userData.exercisePreferences.stretching}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "stretching",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="stretching" className="text-lg">
                      Stretching
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="taiChi"
                      checked={userData.exercisePreferences.taiChi}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "taiChi",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="taiChi" className="text-lg">
                      Tai Chi
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="strengthening"
                      checked={userData.exercisePreferences.strengthening}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "strengthening",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="strengthening" className="text-lg">
                      Strengthening
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="cardio"
                      checked={userData.exercisePreferences.cardio}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "cardio",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="cardio" className="text-lg">
                      Cardio
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="balance"
                      checked={userData.exercisePreferences.balance}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "balance",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="balance" className="text-lg">
                      Balance
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="dancing"
                      checked={userData.exercisePreferences.dancing}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "dancing",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="dancing" className="text-lg">
                      Dancing
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="seatedWorkouts"
                      checked={userData.exercisePreferences.seatedWorkouts}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "exercisePreferences",
                          "seatedWorkouts",
                          checked === true,
                        )
                      }
                      className="h-6 w-6"
                    />
                    <Label htmlFor="seatedWorkouts" className="text-lg">
                      Seated Workouts
                    </Label>
                  </div>
                </div>
              </div>
            )}

          {!showThankYou &&
            ((step === 7 && userData.userType === "caregiver") ||
              (step === 6 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">
                  Equipment & Daily Movement
                </h2>
                <p className="text-lg">
                  Stride is designed around short 1-3 minute movement breaks
                  throughout the day. Let's see what equipment{" "}
                  {userData.userType === "caregiver"
                    ? "your client has"
                    : "you have"}
                  available.
                </p>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-lg font-medium">
                      Equipment Available at Home
                    </Label>
                    <p className="text-base text-gray-600">
                      Select all that apply:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="sturdyChair"
                          checked={userData.equipment.sturdyChair}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "equipment",
                              "sturdyChair",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="sturdyChair" className="text-lg">
                          Sturdy Chair
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="resistanceBands"
                          checked={userData.equipment.resistanceBands}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "equipment",
                              "resistanceBands",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="resistanceBands" className="text-lg">
                          Resistance Bands
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="lightWeights"
                          checked={userData.equipment.lightWeights}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "equipment",
                              "lightWeights",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="lightWeights" className="text-lg">
                          Light Weights (1-5 lbs)
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="stepOrStairs"
                          checked={userData.equipment.stepOrStairs}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "equipment",
                              "stepOrStairs",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="stepOrStairs" className="text-lg">
                          Step or Stairs
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="noEquipment"
                          checked={userData.equipment.none}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "equipment",
                              "none",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="noEquipment" className="text-lg">
                          None - I prefer no equipment workouts
                        </Label>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <Label className="text-lg font-medium">
                      Mobility Aids Used
                    </Label>
                    <p className="text-base text-gray-600">
                      Select all that apply:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="wheelchair"
                          checked={userData.mobilityAids.wheelchair}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "mobilityAids",
                              "wheelchair",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="wheelchair" className="text-lg">
                          Wheelchair
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="walker"
                          checked={userData.mobilityAids.walker}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "mobilityAids",
                              "walker",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="walker" className="text-lg">
                          Walker
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="cane"
                          checked={userData.mobilityAids.cane}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "mobilityAids",
                              "cane",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="cane" className="text-lg">
                          Cane or Walking Stick
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="noMobilityAids"
                          checked={userData.mobilityAids.none}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "mobilityAids",
                              "none",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="noMobilityAids" className="text-lg">
                          None - No mobility aids needed
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <span className="text-2xl">⏰</span>
                      </div>
                      <div className="ml-3">
                        <h4 className="text-lg font-semibold text-blue-800 mb-1">
                          About Stride Movement Breaks
                        </h4>
                        <p className="text-blue-700">
                          Each Stride exercise is designed to take just 1-3
                          minutes. The idea is to do several of these short
                          movement breaks throughout your day - maybe one after
                          breakfast, one during a TV commercial, and one before
                          dinner. This approach is more effective and
                          sustainable than longer workout sessions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          {!showThankYou &&
            ((step === 8 && userData.userType === "caregiver") ||
              (step === 7 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Hobbies & Interests</h2>
                <p className="text-lg">
                  {userData.userType === "caregiver"
                    ? "What are some of your client's favourite hobbies or interests?"
                    : "What are some of your favourite hobbies or interests?"}
                </p>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-4">
                  <p className="text-sm text-blue-800 font-medium mb-2">
                    💡 Examples:
                  </p>
                  <p className="text-sm text-blue-700">
                    Gardening, cooking, reading, music
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="hobbiesInterests"
                      className="text-lg font-medium"
                    >
                      {userData.userType === "caregiver" ? "Client's" : "Your"}{" "}
                      Hobbies & Interests
                    </Label>
                    <textarea
                      id="hobbiesInterests"
                      value={userData.hobbiesInterests}
                      onChange={(e) =>
                        setUserData({
                          ...userData,
                          hobbiesInterests: e.target.value,
                        })
                      }
                      name="hobbiesInterests"
                      placeholder={
                        userData.userType === "caregiver"
                          ? "Tell us about your client's hobbies and interests..."
                          : "Tell us about your hobbies and interests..."
                      }
                      className="text-lg p-6 w-full border-2 border-gray-200 rounded-lg resize-none focus:border-blue-400 focus:outline-none"
                      rows={3}
                    />
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="shortTermAspiration"
                        className="text-lg font-medium"
                      >
                        What are{" "}
                        {userData.userType === "caregiver" ? "they" : "you"}{" "}
                        looking forward to in the next 2-4 weeks?
                      </Label>
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-4">
                        <p className="text-sm text-green-800 font-medium mb-2">
                          🎯 Short-term examples:
                        </p>
                        <p className="text-sm text-green-700">
                          Doctor's appointment, family visit, grocery shopping
                          trip
                        </p>
                      </div>
                      <textarea
                        id="shortTermAspiration"
                        value={userData.shortTermAspiration}
                        onChange={(e) =>
                          setUserData({
                            ...userData,
                            shortTermAspiration: e.target.value,
                          })
                        }
                        name="shortTermAspiration"
                        placeholder={
                          userData.userType === "caregiver"
                            ? "What is your client looking forward to in the next few weeks?"
                            : "What are you looking forward to in the next few weeks?"
                        }
                        className="text-lg p-6 w-full border-2 border-gray-200 rounded-lg resize-none focus:border-blue-400 focus:outline-none"
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="longTermAspiration"
                        className="text-lg font-medium"
                      >
                        What are{" "}
                        {userData.userType === "caregiver" ? "they" : "you"}{" "}
                        looking forward to in the next 2-6 months?
                      </Label>
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-3">
                        <p className="text-sm text-blue-800 font-medium mb-2">
                          🌟 Long-term examples:
                        </p>
                        <p className="text-sm text-blue-700">
                          Family wedding, vacation, grandchild's birthday
                        </p>
                      </div>
                      <textarea
                        id="longTermAspiration"
                        value={userData.longTermAspiration}
                        onChange={(e) =>
                          setUserData({
                            ...userData,
                            longTermAspiration: e.target.value,
                          })
                        }
                        name="longTermAspiration"
                        placeholder={
                          userData.userType === "caregiver"
                            ? "What is your client looking forward to in the coming months?"
                            : "What are you looking forward to in the coming months?"
                        }
                        className="text-lg p-6 w-full border-2 border-gray-200 rounded-lg resize-none focus:border-blue-400 focus:outline-none"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

          {!showThankYou &&
            ((step === 9 && userData.userType === "caregiver") ||
              (step === 8 && userData.userType === "older-adult")) && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">
                  {userData.userType === "caregiver" ? "Client's" : "Your"}{" "}
                  Wellness Goals & Preferences
                </h2>
                <p className="text-lg">
                  Help us understand what matters most{" "}
                  {userData.userType === "caregiver"
                    ? "to your client"
                    : "to you"}{" "}
                  in {userData.userType === "caregiver" ? "their" : "your"}{" "}
                  daily movement routine.
                </p>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-lg font-medium">
                      Energy Level Preference
                    </Label>
                    <RadioGroup
                      value={userData.energyLevel}
                      onValueChange={(value) =>
                        handleRadioChange("energyLevel", value)
                      }
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="low"
                          id="low"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="low" className="text-lg">
                          Low - I prefer gentle movements
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="moderate"
                          id="moderate"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="moderate" className="text-lg">
                          Moderate - I can handle some challenge
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="high"
                          id="high"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="high" className="text-lg">
                          High - I want to push myself
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <Label className="text-lg font-medium">
                      Preferred Time of Day
                    </Label>
                    <RadioGroup
                      value={userData.preferredTime}
                      onValueChange={(value) =>
                        handleRadioChange("preferredTime", value)
                      }
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="morning"
                          id="morning"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="morning" className="text-lg">
                          Morning
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="afternoon"
                          id="afternoon"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="afternoon" className="text-lg">
                          Afternoon
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem
                          value="evening"
                          id="evening"
                          className="h-6 w-6"
                        />
                        <Label htmlFor="evening" className="text-lg">
                          Evening
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <Label className="text-lg font-medium">
                      Main Wellness Goals
                    </Label>
                    <p className="text-base text-gray-600">
                      Select all that apply:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="jointMobility"
                          checked={userData.strideGoals.jointMobility}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "strideGoals",
                              "jointMobility",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="jointMobility" className="text-lg">
                          Joint Mobility - Improve flexibility and range of
                          motion
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="balance"
                          checked={userData.strideGoals.balance}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "strideGoals",
                              "balance",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="balance" className="text-lg">
                          Balance - Improve stability and prevent falls
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="cognition"
                          checked={userData.strideGoals.cognition}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "strideGoals",
                              "cognition",
                              checked === true,
                            )
                          }
                          className="h-6 w-6"
                        />
                        <Label htmlFor="cognition" className="text-lg">
                          Cognition - Improve mental sharpness and coordination
                        </Label>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <Label
                      htmlFor="specialConsiderations"
                      className="text-lg font-medium"
                    >
                      Special Notes & Considerations
                    </Label>
                    <p className="text-base text-gray-600">
                      Help us personalize{" "}
                      {userData.userType === "caregiver"
                        ? "your client's"
                        : "your"}{" "}
                      experience! Share anything that would make{" "}
                      {userData.userType === "caregiver" ? "their" : "your"}{" "}
                      workouts safer or more enjoyable.
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-3">
                      <p className="text-sm text-blue-800 font-medium mb-2">
                        💡 Examples:
                      </p>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• "Left knee bothers me sometimes"</li>
                        <li>• "Had hip replacement 2 years ago"</li>
                        <li>• "Worried about falling"</li>
                        <li>• "Want to feel more confident walking"</li>
                      </ul>
                    </div>
                    <textarea
                      id="specialConsiderations"
                      value={userData.specialConsiderations}
                      onChange={(e) =>
                        setUserData({
                          ...userData,
                          specialConsiderations: e.target.value,
                        })
                      }
                      name="specialConsiderations"
                      placeholder={
                        userData.userType === "caregiver"
                          ? "Share anything that would help us create the perfect routine for your client..."
                          : "Share anything that would help us create the perfect routine for you..."
                      }
                      className="text-lg p-6 w-full border-2 border-gray-200 rounded-lg resize-none focus:border-blue-400 focus:outline-none"
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            )}
        </CardContent>

        <CardFooter className="flex justify-between pt-6">
          {showThankYou ? (
            <div className="w-full flex justify-center">
              <Button
                onClick={handleComplete}
                className="text-lg py-6 px-12 bg-green-600 hover:bg-green-700"
              >
                Start My Personalized Routine
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="text-lg py-6 px-8"
              >
                Back
              </Button>

              <Button
                onClick={handleNext}
                className="text-lg py-6 px-8 bg-green-600 hover:bg-green-700"
              >
                {step === totalSteps ? "Complete" : "Next"}
              </Button>
            </>
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default QuizFlow;
