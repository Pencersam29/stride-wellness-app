import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Home, Settings, Info } from "lucide-react";
import QuizFlow from "./QuizFlow";
import MovementDashboard from "./MovementDashboard";
import WorkoutView from "./WorkoutView";
import WeeklyUpdateForm from "./WeeklyUpdateForm";

interface HomeProps {
  initialTab?: "quiz" | "dashboard";
}

const HomePage = ({ initialTab = "quiz" }: HomeProps) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number[]>([2]); // 1-4 scale
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [userQuizData, setUserQuizData] = useState<any>(null);
  const [showWeeklyUpdate, setShowWeeklyUpdate] = useState<boolean>(false);
  const [dailyNote, setDailyNote] = useState<string>("");

  // Handle quiz completion
  const handleQuizComplete = (userData: any) => {
    setUserQuizData(userData);
    setQuizCompleted(true);
    setActiveTab("dashboard");
  };

  // Handle exercise selection
  const handleExerciseSelect = (exercise: any) => {
    setSelectedExercise(exercise);
    setActiveTab("workout");
  };

  // Handle back from workout
  const handleBackFromWorkout = () => {
    setSelectedExercise(null);
    setActiveTab("dashboard");
  };

  // Handle weekly update
  const handleWeeklyUpdate = () => {
    setShowWeeklyUpdate(true);
    setActiveTab("weekly-update");
  };

  // Handle back from weekly update
  const handleBackFromWeeklyUpdate = () => {
    setShowWeeklyUpdate(false);
    setActiveTab("dashboard");
  };

  // Apply font size class based on slider value
  const getFontSizeClass = () => {
    switch (fontSize[0]) {
      case 1:
        return "text-base";
      case 2:
        return "text-lg";
      case 3:
        return "text-xl";
      case 4:
        return "text-2xl";
      default:
        return "text-lg";
    }
  };

  return (
    <div
      className={`min-h-screen bg-background ${highContrast ? "high-contrast" : ""}`}
    >
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background p-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=200&q=80"
              alt="Stride Logo"
              className="h-10 w-10 rounded-full"
            />
            <h1 className={`font-bold ${getFontSizeClass()} text-primary`}>
              Stride
            </h1>
          </div>
          <div className="flex items-center gap-2"></div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setActiveTab("settings")}
              aria-label="Settings"
            >
              <Settings className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setActiveTab("about")}
              aria-label="About"
            >
              <Info className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>
      {/* Daily Note Input Bar */}
      {quizCompleted && (
        <div className="bg-blue-50 border-b border-blue-200 p-4">
          <div className="container mx-auto">
            <div className="flex items-center gap-3">
              <span className="text-lg font-medium text-blue-800">📝</span>
              <input
                type="text"
                placeholder="How are you feeling today? (e.g., 'My knee is a bit sore today' or 'Feeling energetic!')"
                value={dailyNote}
                onChange={(e) => setDailyNote(e.target.value)}
                className={`flex-1 px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${getFontSizeClass()}`}
              />
              {dailyNote && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDailyNote("")}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Clear
                </Button>
              )}
            </div>
            {dailyNote && (
              <div className="mt-2 text-sm text-blue-600">
                💡 This note will help personalize your exercise recommendations
                today
              </div>
            )}
          </div>
        </div>
      )}
      {/* Main Content */}
      <main className="container mx-auto p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {activeTab !== "workout" && activeTab !== "weekly-update" && (
            <TabsList className="mb-6 grid w-full grid-cols-3 lg:w-[600px]">
              <TabsTrigger
                value="quiz"
                className={getFontSizeClass()}
                disabled={quizCompleted}
              >
                Health Quiz
              </TabsTrigger>
              <TabsTrigger
                value="dashboard"
                className={getFontSizeClass()}
                disabled={!quizCompleted}
              >
                Movements
              </TabsTrigger>
              <TabsTrigger
                value="weekly-update"
                className={getFontSizeClass()}
                disabled={!quizCompleted}
              >
                Weekly Update
              </TabsTrigger>
            </TabsList>
          )}

          <TabsContent value="quiz" className="space-y-4">
            <QuizFlow
              onComplete={handleQuizComplete}
              fontSize={getFontSizeClass()}
            />
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-4">
            {quizCompleted ? (
              <MovementDashboard
                fontSize={getFontSizeClass()}
                userQuizData={userQuizData}
                onExerciseSelect={handleExerciseSelect}
                dailyNote={dailyNote}
              />
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                  <p className={`${getFontSizeClass()} mb-4`}>
                    Please complete the health quiz first to get personalized
                    movement recommendations.
                  </p>
                  <Button onClick={() => setActiveTab("quiz")}>
                    Go to Quiz
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="workout" className="space-y-4">
            {selectedExercise && (
              <WorkoutView
                exercise={selectedExercise}
                onBack={handleBackFromWorkout}
                onComplete={(exerciseId) => {
                  console.log("Exercise completed:", exerciseId);
                  // Handle completion logic here
                }}
                onFavorite={(exerciseId) => {
                  console.log("Exercise favorited:", exerciseId);
                  // Handle favorite logic here
                }}
              />
            )}
          </TabsContent>

          <TabsContent value="weekly-update" className="space-y-4">
            {showWeeklyUpdate && (
              <WeeklyUpdateForm
                clientName={userQuizData?.clientName || userQuizData?.nickname}
                isCaregiver={userQuizData?.userType === "caregiver"}
                onSubmit={(updateData) => {
                  console.log("Weekly update submitted:", updateData);
                  // Handle update submission logic here
                  handleBackFromWeeklyUpdate();
                }}
              />
            )}
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className={`${getFontSizeClass()} mb-6 font-bold`}>
                  Accessibility Settings
                </h2>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="high-contrast"
                      className={getFontSizeClass()}
                    >
                      High Contrast Mode
                    </Label>
                    <Switch
                      id="high-contrast"
                      checked={highContrast}
                      onCheckedChange={setHighContrast}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="font-size" className={getFontSizeClass()}>
                        Font Size
                      </Label>
                      <span className={getFontSizeClass()}>
                        {fontSize[0] === 1
                          ? "Small"
                          : fontSize[0] === 2
                            ? "Medium"
                            : fontSize[0] === 3
                              ? "Large"
                              : "Extra Large"}
                      </span>
                    </div>
                    <Slider
                      id="font-size"
                      min={1}
                      max={4}
                      step={1}
                      value={fontSize}
                      onValueChange={setFontSize}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={() => setActiveTab(quizCompleted ? "dashboard" : "quiz")}
              className={getFontSizeClass()}
            >
              Back to {quizCompleted ? "Movements" : "Quiz"}
            </Button>
          </TabsContent>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className={`${getFontSizeClass()} mb-4 font-bold`}>
                  About Stride
                </h2>
                <p className={getFontSizeClass()}>
                  Stride is a preventative wellness app designed for older
                  adults (65+) that delivers personalized 1-2 minute movement
                  routines focusing on joint mobility, balance, and cognitive
                  health.
                </p>
                <h3 className={`${getFontSizeClass()} mb-2 mt-4 font-semibold`}>
                  Our Mission
                </h3>
                <p className={getFontSizeClass()}>
                  To help seniors maintain independence and improve quality of
                  life through simple, accessible daily movements.
                </p>
              </CardContent>
            </Card>

            <Button
              onClick={() => setActiveTab(quizCompleted ? "dashboard" : "quiz")}
              className={getFontSizeClass()}
            >
              Back to {quizCompleted ? "Movements" : "Quiz"}
            </Button>
          </TabsContent>
        </Tabs>
      </main>
      {/* Footer */}
      <footer className="border-t bg-background p-4 text-center">
        <p className={`${getFontSizeClass()} text-muted-foreground`}>
          © 2025 Stride Health - Wellness App
        </p>
      </footer>
    </div>
  );
};

export default HomePage;
