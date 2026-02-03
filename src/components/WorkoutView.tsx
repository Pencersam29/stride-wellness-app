import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Heart,
  Trophy,
  Star,
  Sparkles,
  Target,
  Zap,
  Award,
  TrendingUp,
  Flame,
  Crown,
  Volume2,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSelector from "./LanguageSelector";

interface WorkoutViewProps {
  exercise?: {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    videoUrl?: string;
    steps: string[];
    duration: number; // in seconds
    category: "balance" | "mobility" | "cognition";
    personalizedReason?: string;
    expectedOutcome?: string;
  };
  onBack?: () => void;
  onComplete?: (exerciseId: string) => void;
  onFavorite?: (exerciseId: string) => void;
}

const WorkoutView = ({
  exercise = {
    id: "1",
    name: "Seated Ankle Rotations",
    description:
      "Gentle ankle movements to improve joint mobility and circulation.",
    imageUrl: "",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    steps: [
      "Sit comfortably in a chair with your feet flat on the ground.",
      "Lift your right foot slightly off the ground.",
      "Rotate your ankle in a clockwise direction 5 times.",
      "Rotate your ankle in a counter-clockwise direction 5 times.",
      "Lower your right foot and repeat with your left foot.",
      "Take your time and breathe normally throughout the exercise.",
    ],
    duration: 60,
    category: "mobility" as const,
  },
  onBack = () => {},
  onComplete = () => {},
  onFavorite = () => {},
}) => {
  // Log when component mounts to help with debugging
  React.useEffect(() => {
    console.log("WorkoutView mounted with exercise:", exercise);
  }, [exercise]);

  const [isCompleted, setIsCompleted] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showVictoryScreen, setShowVictoryScreen] = useState(false);
  const [exerciseVideo, setExerciseVideo] = useState<string>("");
  const [loadingVideo, setLoadingVideo] = useState(true);
  const [showMilestoneProgress, setShowMilestoneProgress] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(7); // Mock data - would come from user progress
  const [weeklyGoal, setWeeklyGoal] = useState(5);
  const [completedThisWeek, setCompletedThisWeek] = useState(3);
  const [totalCompleted, setTotalCompleted] = useState(42);
  const [nextMilestone, setNextMilestone] = useState(50);
  const [showStreakBonus, setShowStreakBonus] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [userFeedback, setUserFeedback] = useState("");
  const [selectedFeeling, setSelectedFeeling] = useState("");
  const [feedbackCompleted, setFeedbackCompleted] = useState(false);

  // Set up exercise video based on category and exercise type
  useEffect(() => {
    const getExerciseVideo = () => {
      setLoadingVideo(true);
      console.log("Setting up video for exercise:", exercise.name);

      // Use provided videoUrl or get appropriate video based on exercise
      let videoUrl = exercise.videoUrl;

      if (!videoUrl) {
        // Map exercises to appropriate senior-friendly instructional videos
        const videoMap: { [key: string]: string } = {
          "Seated Ankle Circles": "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Seated Ankle Rotations": "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Standing Balance Practice":
            "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Hand-Eye Coordination": "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Gentle Neck Stretches": "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Seated Marching": "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Memory Match": "https://www.youtube.com/embed/dQw4w9WgXcQ",
          "Seated Shoulder Rolls": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        };

        // Get video based on exercise name or category
        videoUrl =
          videoMap[exercise.name] || getCategoryVideo(exercise.category);
      }

      setExerciseVideo(videoUrl);
      setLoadingVideo(false);
    };

    const getCategoryVideo = (category: string) => {
      const categoryVideos: { [key: string]: string } = {
        balance: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        mobility: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        cognition: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      };
      return (
        categoryVideos[category] || "https://www.youtube.com/embed/dQw4w9WgXcQ"
      );
    };

    getExerciseVideo();
  }, [exercise]);

  const handleComplete = () => {
    setIsCompleted(true);
    setCompletedThisWeek((prev) => prev + 1);
    setTotalCompleted((prev) => prev + 1);

    // Check for streak bonus (every 7 days)
    if ((currentStreak + 1) % 7 === 0) {
      setShowStreakBonus(true);
    }

    setCurrentStreak((prev) => prev + 1);
    setShowVictoryScreen(true);
    onComplete(exercise.id);

    // Show milestone progress after initial celebration
    setTimeout(() => {
      setShowMilestoneProgress(true);
    }, 2000);

    // Show feedback form after celebration
    setTimeout(() => {
      setShowFeedbackForm(true);
    }, 4000);

    // Auto-hide victory screen after 12 seconds ONLY if feedback is completed
    setTimeout(() => {
      if (feedbackCompleted) {
        setShowVictoryScreen(false);
        setShowMilestoneProgress(false);
        setShowStreakBonus(false);
        setShowFeedbackForm(false);
      }
    }, 12000);
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    onFavorite(exercise.id);
  };

  // Get category color
  const getCategoryColor = () => {
    switch (exercise.category) {
      case "balance":
        return "bg-green-500";
      case "mobility":
        return "bg-yellow-500";
      case "cognition":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  // Get personalized celebration message based on exercise type
  const getCelebrationMessage = (category: string, exerciseName: string) => {
    const messages = {
      balance: [
        "You just strengthened your stability and reduced your fall risk! Your body is building confidence with every movement.",
        "Amazing! You're training your inner balance system and improving your coordination. This helps you feel more secure on your feet.",
        "Wonderful! You just enhanced your proprioception - your body's ability to know where it is in space. This keeps you steady and confident.",
      ],
      mobility: [
        "Excellent! You just increased blood flow to your joints and improved your range of motion. Your body will thank you for this.",
        "Great work! You're keeping your joints healthy and preventing stiffness. Every movement counts toward staying active.",
        "Perfect! You just nourished your joints with movement and improved your flexibility. This helps with daily activities.",
      ],
      cognition: [
        "Brilliant! You just gave your brain a workout and strengthened neural connections. Mental exercises keep your mind sharp.",
        "Fantastic! You're building cognitive resilience and improving focus. Your brain loves these challenges.",
        "Wonderful! You just enhanced your memory and processing speed. Mental fitness is just as important as physical fitness.",
      ],
    };

    const categoryMessages =
      messages[category as keyof typeof messages] || messages.mobility;
    const randomIndex = Math.floor(Math.random() * categoryMessages.length);
    return categoryMessages[randomIndex];
  };

  return (
    <div className="bg-white p-6 rounded-xl max-w-5xl mx-auto relative">
      <LanguageSelector />
      {/* Enhanced Victory Screen Overlay */}
      <AnimatePresence>
        {showVictoryScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gradient-to-br from-purple-900/90 via-blue-900/90 to-green-900/90 flex items-center justify-center z-50 overflow-hidden"
          >
            {/* Confetti Background Effect */}
            <div className="absolute inset-0">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{
                    x: Math.random() * window.innerWidth,
                    y: -20,
                    rotate: 0,
                    scale: 0,
                  }}
                  animate={{
                    y: window.innerHeight + 20,
                    rotate: 360,
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    delay: Math.random() * 2,
                    repeat: Infinity,
                  }}
                  className={`absolute w-3 h-3 ${
                    [
                      "bg-yellow-400",
                      "bg-pink-400",
                      "bg-blue-400",
                      "bg-green-400",
                      "bg-purple-400",
                    ][i % 5]
                  } rounded-full`}
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: -100 }}
              className="bg-white rounded-3xl p-8 text-center max-w-lg mx-4 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 opacity-50" />

              <div className="relative z-10">
                {/* Main Trophy Animation */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 1, delay: 0.2 }}
                  className="mb-6"
                >
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Trophy className="h-24 w-24 text-yellow-500 mx-auto drop-shadow-lg" />
                    </motion.div>

                    {/* Sparkle effects around trophy */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                          x: [0, Math.cos((i * 45 * Math.PI) / 180) * 40],
                          y: [0, Math.sin((i * 45 * Math.PI) / 180) * 40],
                        }}
                        transition={{
                          duration: 2,
                          delay: 0.5 + i * 0.1,
                          repeat: Infinity,
                          repeatDelay: 1,
                        }}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      >
                        <Sparkles className="h-4 w-4 text-yellow-400" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Celebration Text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    🎉 FANTASTIC! 🎉
                  </h2>
                  <p className="text-2xl font-semibold text-gray-800 mb-4">
                    You just completed {exercise.name}!
                  </p>
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-xl border-2 border-green-300 mb-4">
                    <p className="text-xl font-semibold text-green-800 mb-2">
                      🌟 Here's what you just accomplished:
                    </p>
                    <p className="text-lg text-green-700 leading-relaxed">
                      {getCelebrationMessage(exercise.category, exercise.name)}
                    </p>
                  </div>

                  {/* Streak Bonus */}
                  {showStreakBonus && (
                    <motion.div
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-2 rounded-full mb-4 inline-block"
                    >
                      <div className="flex items-center gap-2">
                        <Flame className="h-5 w-5" />
                        <span className="font-bold">STREAK BONUS! 🔥</span>
                        <Flame className="h-5 w-5" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                {/* Enhanced Star Rating */}
                <motion.div
                  className="flex justify-center gap-2 mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{
                        scale: 1,
                        rotate: 0,
                      }}
                      transition={{
                        delay: 1.2 + i * 0.1,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          delay: 2 + i * 0.2,
                          repeat: Infinity,
                          repeatDelay: 3,
                        }}
                      >
                        <Star className="h-8 w-8 text-yellow-400 fill-current drop-shadow-md" />
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Progress to Milestones */}
                <AnimatePresence>
                  {showMilestoneProgress && (
                    <motion.div
                      initial={{ opacity: 0, y: 30, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -30, scale: 0.8 }}
                      className="space-y-4 mb-6"
                    >
                      {/* Weekly Goal Progress */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border-2 border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-blue-600" />
                            <span className="font-semibold text-blue-800">
                              Weekly Goal
                            </span>
                          </div>
                          <span className="text-2xl font-bold text-blue-600">
                            {completedThisWeek}/{weeklyGoal}
                          </span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-3 mb-2">
                          <motion.div
                            initial={{
                              width: `${((completedThisWeek - 1) / weeklyGoal) * 100}%`,
                            }}
                            animate={{
                              width: `${(completedThisWeek / weeklyGoal) * 100}%`,
                            }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full relative overflow-hidden"
                          >
                            <motion.div
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            />
                          </motion.div>
                        </div>
                        {completedThisWeek >= weeklyGoal && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-center text-green-600 font-bold flex items-center justify-center gap-1"
                          >
                            <Crown className="h-4 w-4" />
                            WEEKLY GOAL ACHIEVED!
                            <Crown className="h-4 w-4" />
                          </motion.div>
                        )}
                      </div>

                      {/* Current Streak */}
                      <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-xl border-2 border-orange-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Flame className="h-5 w-5 text-orange-600" />
                            <span className="font-semibold text-orange-800">
                              Current Streak
                            </span>
                          </div>
                          <motion.span
                            initial={{ scale: 1 }}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="text-2xl font-bold text-orange-600"
                          >
                            {currentStreak} days! 🔥
                          </motion.span>
                        </div>
                        <p className="text-sm text-orange-700">
                          You're on fire! Keep it up!
                        </p>
                      </div>

                      {/* Milestone Progress */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border-2 border-purple-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Award className="h-5 w-5 text-purple-600" />
                            <span className="font-semibold text-purple-800">
                              Next Milestone
                            </span>
                          </div>
                          <span className="text-lg font-bold text-purple-600">
                            {totalCompleted}/{nextMilestone}
                          </span>
                        </div>
                        <div className="w-full bg-purple-200 rounded-full h-3 mb-2">
                          <motion.div
                            initial={{
                              width: `${((totalCompleted - 1) / nextMilestone) * 100}%`,
                            }}
                            animate={{
                              width: `${(totalCompleted / nextMilestone) * 100}%`,
                            }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full relative overflow-hidden"
                          >
                            <motion.div
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                            />
                          </motion.div>
                        </div>
                        <p className="text-sm text-purple-700">
                          Only {nextMilestone - totalCompleted} more to unlock
                          your next achievement!
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Motivational Message */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: showMilestoneProgress ? 3 : 1.5 }}
                  className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border-2 border-yellow-300 mb-6"
                >
                  <div className="flex items-center justify-center gap-2 text-xl text-gray-700 mb-2">
                    <TrendingUp className="h-6 w-6 text-green-500" />
                    <span className="font-bold text-orange-800">
                      Small Actions, Big Impact!
                    </span>
                    <Zap className="h-6 w-6 text-yellow-500" />
                  </div>
                  <p className="text-lg text-center text-orange-700 font-medium">
                    Every movement you make is an investment in your health,
                    independence, and quality of life. You're building strength
                    that lasts!
                  </p>
                </motion.div>

                {/* Feedback Form */}
                <AnimatePresence>
                  {showFeedbackForm && (
                    <motion.div
                      initial={{ opacity: 0, y: 30, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -30, scale: 0.8 }}
                      className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border-2 border-blue-200 mb-6"
                    >
                      <h3 className="text-2xl font-bold text-center mb-4 text-blue-800">
                        🎉 How are you feeling right now? 🎉
                      </h3>
                      <p className="text-lg text-center text-blue-700 mb-6">
                        Your body just did something amazing! Tell us how you
                        feel:
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {[
                          { emoji: "😊", label: "Happy", value: "happy" },
                          { emoji: "🤗", label: "Great", value: "great" },
                          { emoji: "😔", label: "Tired", value: "tired" },
                          { emoji: "😞", label: "Sore", value: "sore" },
                        ].map((feeling) => (
                          <motion.button
                            key={feeling.value}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedFeeling(feeling.value)}
                            className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                              selectedFeeling === feeling.value
                                ? "border-blue-500 bg-blue-100 shadow-lg"
                                : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50"
                            }`}
                          >
                            <div className="text-3xl mb-2">{feeling.emoji}</div>
                            <div className="text-base font-medium">
                              {feeling.label}
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      <div className="mb-6">
                        <label className="block text-lg font-medium text-blue-800 mb-2">
                          Tell us more (optional):
                        </label>
                        <textarea
                          value={userFeedback}
                          onChange={(e) => setUserFeedback(e.target.value)}
                          placeholder="How did the exercise feel? Any thoughts to share..."
                          className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg resize-none focus:border-blue-400 focus:outline-none"
                          rows={3}
                        />
                      </div>

                      <div className="text-center">
                        <Button
                          onClick={() => {
                            console.log("User feedback:", {
                              feeling: selectedFeeling,
                              comment: userFeedback,
                            });
                            setFeedbackCompleted(true);
                            setShowFeedbackForm(false);
                            // Auto-hide victory screen after feedback is submitted
                            setTimeout(() => {
                              setShowVictoryScreen(false);
                              setShowMilestoneProgress(false);
                              setShowStreakBonus(false);
                            }, 2000);
                          }}
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 px-6 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
                        >
                          Share My Feeling! 💝
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Only show Continue button if feedback is completed or not shown yet */}
                {(!showFeedbackForm || feedbackCompleted) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: showMilestoneProgress ? 3.5 : 2 }}
                  >
                    <Button
                      onClick={() => {
                        setShowVictoryScreen(false);
                        setShowMilestoneProgress(false);
                        setShowStreakBonus(false);
                        setShowFeedbackForm(false);
                        setFeedbackCompleted(false);
                      }}
                      className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      Continue Your Journey! 🚀
                    </Button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Back button */}
      <Button
        variant="ghost"
        className="mb-4 text-lg flex items-center gap-2"
        onClick={onBack}
      >
        <ArrowLeft className="h-6 w-6" />
        Back to exercises
      </Button>

      {/* Exercise Image at the top - full width */}
      <div className="mb-8">
        <div className="relative">
          <div
            className={`absolute top-0 left-0 ${getCategoryColor()} text-white px-3 py-1 rounded-tl-lg rounded-br-lg text-lg font-medium z-10`}
          >
            {exercise.category.charAt(0).toUpperCase() +
              exercise.category.slice(1)}
          </div>
          <div className="w-full h-80 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden">
            {exercise.imageUrl &&
            exercise.imageUrl !== "" &&
            !exercise.imageUrl.includes("undefined") &&
            (exercise.imageUrl.startsWith(
              "https://oaidalleapiprodscus.blob.core.windows.net",
            ) ||
              exercise.imageUrl.startsWith("https://images.unsplash.com") ||
              exercise.imageUrl.startsWith("https://")) ? (
              <img
                src={exercise.imageUrl}
                alt={exercise.name}
                className="w-full h-full object-contain rounded-lg"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  console.log(
                    "Exercise image failed to load:",
                    exercise.imageUrl,
                  );
                  // Show fallback content
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="text-center">
                        <div class="text-4xl mb-2">🏃‍♀️</div>
                        <div class="text-lg font-medium text-gray-700 mb-1">
                          ${exercise.name}
                        </div>
                        <div class="text-sm text-gray-600">
                          Ready to get moving!
                        </div>
                      </div>
                    `;
                  }
                }}
                onLoad={() => {
                  console.log(
                    "Exercise image loaded successfully:",
                    exercise.imageUrl,
                  );
                }}
              />
            ) : (
              <div className="text-center">
                <div className="text-4xl mb-2">🏃‍♀️</div>
                <div className="text-lg font-medium text-gray-700 mb-1">
                  {exercise.name}
                </div>
                <div className="text-sm text-gray-600">
                  Ready to get moving!
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content - Steps first */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{exercise.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{exercise.description}</p>
          </div>

          {/* Motivational Pre-Exercise Section */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border-l-4 border-yellow-400">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🌟</span>
              <h4 className="text-xl font-semibold text-yellow-800">
                You're About to Feel Amazing!
              </h4>
            </div>
            <p className="text-lg text-yellow-700 leading-relaxed">
              This exercise is designed just for you. Take a deep breath, smile,
              and let's move your body in a way that feels good. You've got
              this!
            </p>
          </div>

          {/* Simplified Step-by-Step Instructions - PRIORITY */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2 text-blue-800">
                <span className="text-3xl">🚀</span>
                Ready? Let's Do This! ({exercise.steps.length} simple steps)
              </h2>
              <Button
                variant="outline"
                className="flex items-center gap-2 bg-green-50 border-green-300 hover:bg-green-100 hover:border-green-500 text-green-700 font-medium px-4 py-2"
                onClick={() => {
                  // Placeholder for reading all steps
                  console.log("Reading all exercise steps");
                  const allSteps = exercise.steps.join(". ");
                  console.log("All steps:", allSteps);
                  // Future implementation:
                  // const utterance = new SpeechSynthesisUtterance(`Here are all the steps for ${exercise.name}. ${allSteps}`);
                  // speechSynthesis.speak(utterance);
                }}
                title="Listen to all steps"
              >
                <Volume2 className="h-5 w-5" />
                Read All Steps
              </Button>
            </div>
            <div className="space-y-3">
              {exercise.steps.map((step, index) => {
                // Make steps more concise by removing redundant words
                const conciseStep = step
                  .replace(
                    /^(Sit comfortably in a chair with your feet flat on the ground\.|Sit comfortably in a chair\.)/i,
                    "Sit with feet flat",
                  )
                  .replace(
                    /Take your time and breathe normally throughout the exercise\./i,
                    "Breathe naturally",
                  )
                  .replace(
                    /Lift your (right|left) foot slightly off the ground/i,
                    "Lift your $1 foot slightly",
                  )
                  .replace(
                    /Rotate your ankle in a (clockwise|counter-clockwise) direction (\d+) times/i,
                    "Rotate ankle $1 $2x",
                  )
                  .replace(
                    /Lower your (right|left) foot and repeat with your (right|left) foot/i,
                    "Switch to other foot",
                  )
                  .replace(/throughout the exercise/i, "");

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-4 bg-white rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-lg leading-relaxed font-medium text-gray-800 flex-1">
                          {conciseStep}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-shrink-0 h-10 w-10 p-0 rounded-full border-2 border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
                          onClick={() => {
                            // Placeholder for text-to-speech functionality
                            console.log("Reading step:", conciseStep);
                            // Future implementation: use Web Speech API or similar
                            // const utterance = new SpeechSynthesisUtterance(conciseStep);
                            // speechSynthesis.speak(utterance);
                          }}
                          title="Listen to this step"
                        >
                          <Volume2 className="h-4 w-4 text-blue-600" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Encouraging reminder */}
            <div className="mt-6 p-4 bg-green-50 rounded-xl border-2 border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">💚</span>
                <h4 className="text-lg font-semibold text-green-800">
                  Listen to Your Body
                </h4>
              </div>
              <p className="text-base text-green-700 leading-relaxed">
                Move at your own pace. If something feels uncomfortable, modify
                it or take a break. You're doing great!
              </p>
            </div>
          </div>
        </div>

        {/* Right sidebar - Duration, actions, and additional content */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-gray-600" />
                <span className="text-lg font-medium">
                  {exercise.duration && exercise.duration > 0
                    ? `${Math.floor(exercise.duration / 60)}:${(exercise.duration % 60).toString().padStart(2, "0")} minutes`
                    : "1:00 minutes"}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Take your time with each step
              </p>
            </CardContent>
          </Card>

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            <Button
              variant={isCompleted ? "secondary" : "default"}
              size="lg"
              className="text-lg flex items-center justify-center gap-2"
              onClick={handleComplete}
            >
              <CheckCircle className="h-6 w-6" />
              {isCompleted ? "Completed" : "Mark Complete"}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className={`text-lg flex items-center justify-center gap-2 ${isFavorite ? "text-red-500 border-red-500" : ""}`}
              onClick={handleFavorite}
            >
              <Heart
                className={`h-6 w-6 ${isFavorite ? "fill-red-500" : ""}`}
              />
              {isFavorite ? "Favorited" : "Add to Favorites"}
            </Button>
          </div>

          {/* Personalized Exercise Instructions */}
          {exercise.personalizedReason && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border-l-4 border-purple-400">
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0">
                  <span className="text-xl">💡</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">
                    Why This is Perfect for You
                  </h3>
                  <p className="text-sm text-purple-700 leading-relaxed">
                    {exercise.personalizedReason}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Expected Outcome */}
          {exercise.expectedOutcome && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border-l-4 border-green-400">
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0">
                  <span className="text-xl">🎯</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    What You Can Expect
                  </h3>
                  <p className="text-sm text-green-700 leading-relaxed">
                    {exercise.expectedOutcome}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Encouragement Section */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border-l-4 border-yellow-400">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💪</span>
              <h4 className="text-lg font-semibold text-yellow-800">
                You've Got This!
              </h4>
            </div>
            <p className="text-sm text-yellow-700 leading-relaxed">
              Every movement counts toward your wellness goals. Focus on how
              good it feels to move your body!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutView;
