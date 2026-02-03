import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import { motion } from "framer-motion";

interface LeaderboardUser {
  id: string;
  name: string;
  rank: number;
  activitiesCompleted: number;
  streak: number;
  isCurrentUser?: boolean;
}

interface LeaderboardWidgetProps {
  userLocation?: "retirement-home" | "home-care";
  currentUserId?: string;
  className?: string;
}

const LeaderboardWidget: React.FC<LeaderboardWidgetProps> = ({
  userLocation = "home-care",
  currentUserId = "current-user",
  className = "",
}) => {
  // Mock leaderboard data - in real app this would come from API
  const mockLeaderboardData: LeaderboardUser[] = [
    {
      id: "user-1",
      name: "Margaret S.",
      rank: 1,
      activitiesCompleted: 12,
      streak: 7,
    },
    {
      id: "user-2",
      name: "Robert C.",
      rank: 2,
      activitiesCompleted: 11,
      streak: 5,
    },
    {
      id: "user-3",
      name: "Dorothy W.",
      rank: 3,
      activitiesCompleted: 10,
      streak: 4,
    },
    {
      id: currentUserId,
      name: "You",
      rank: 5,
      activitiesCompleted: 8,
      streak: 3,
      isCurrentUser: true,
    },
    {
      id: "user-4",
      name: "James T.",
      rank: 4,
      activitiesCompleted: 9,
      streak: 6,
    },
    {
      id: "user-5",
      name: "Helen M.",
      rank: 6,
      activitiesCompleted: 7,
      streak: 2,
    },
  ];

  const currentUser = mockLeaderboardData.find((user) => user.isCurrentUser);
  const topThree = mockLeaderboardData.slice(0, 3);
  const totalUsers = mockLeaderboardData.length;

  // Calculate progress to next rank
  const getProgressToNextRank = () => {
    if (!currentUser) return 0;
    if (currentUser.rank === 1) return 100;

    const nextRankUser = mockLeaderboardData.find(
      (user) => user.rank === currentUser.rank - 1,
    );
    if (!nextRankUser) return 0;

    const activitiesNeeded =
      nextRankUser.activitiesCompleted - currentUser.activitiesCompleted;
    const maxGap = 5; // Assume max gap of 5 activities
    const progress = Math.max(
      0,
      Math.min(100, ((maxGap - activitiesNeeded) / maxGap) * 100),
    );
    return progress;
  };

  const progressToNext = getProgressToNextRank();
  const locationLabel =
    userLocation === "retirement-home" ? "Sunset Manor" : "Your Neighborhood";

  const getPodiumIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return null;
    }
  };

  const getPodiumHeight = (rank: number) => {
    switch (rank) {
      case 1:
        return "h-12";
      case 2:
        return "h-10";
      case 3:
        return "h-8";
      default:
        return "h-6";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2 text-indigo-800">
            <span>🏆</span>
            Weekly Leaderboard
          </CardTitle>
          <p className="text-sm text-indigo-600 font-medium">
            You're building healthy habits! See how you rank this week 👟
          </p>
          <Badge variant="outline" className="text-xs w-fit">
            {locationLabel}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Top 3 Podium */}
          <div className="flex items-end justify-center gap-2 mb-4">
            {/* 2nd Place */}
            <div className="flex flex-col items-center">
              <div className="text-xs font-medium text-gray-600 mb-1">
                {topThree[1]?.name}
              </div>
              <div className="flex flex-col items-center">
                {getPodiumIcon(2)}
                <div
                  className={`w-12 ${getPodiumHeight(2)} bg-gray-300 rounded-t-lg flex items-end justify-center pb-1`}
                >
                  <span className="text-xs font-bold text-gray-700">2</span>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {topThree[1]?.activitiesCompleted} activities
              </div>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center">
              <div className="text-xs font-medium text-yellow-700 mb-1">
                {topThree[0]?.name}
              </div>
              <div className="flex flex-col items-center">
                {getPodiumIcon(1)}
                <div
                  className={`w-12 ${getPodiumHeight(1)} bg-yellow-400 rounded-t-lg flex items-end justify-center pb-1`}
                >
                  <span className="text-xs font-bold text-yellow-800">1</span>
                </div>
              </div>
              <div className="text-xs text-yellow-600 mt-1">
                {topThree[0]?.activitiesCompleted} activities
              </div>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center">
              <div className="text-xs font-medium text-amber-700 mb-1">
                {topThree[2]?.name}
              </div>
              <div className="flex flex-col items-center">
                {getPodiumIcon(3)}
                <div
                  className={`w-12 ${getPodiumHeight(3)} bg-amber-500 rounded-t-lg flex items-end justify-center pb-1`}
                >
                  <span className="text-xs font-bold text-amber-800">3</span>
                </div>
              </div>
              <div className="text-xs text-amber-600 mt-1">
                {topThree[2]?.activitiesCompleted} activities
              </div>
            </div>
          </div>

          {/* Current User Rank */}
          {currentUser && (
            <div className="bg-white rounded-lg p-3 border-2 border-indigo-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={currentUser.rank <= 3 ? "default" : "secondary"}
                    className={currentUser.rank <= 3 ? "bg-indigo-600" : ""}
                  >
                    #{currentUser.rank}
                  </Badge>
                  <span className="font-semibold text-indigo-800">
                    Your Rank
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {currentUser.activitiesCompleted} activities this week
                </div>
              </div>

              {/* Progress to Next Rank */}
              {currentUser.rank > 1 && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600">
                      Progress to rank #{currentUser.rank - 1}
                    </span>
                    <span className="text-indigo-600 font-medium">
                      {Math.round(progressToNext)}%
                    </span>
                  </div>
                  <Progress value={progressToNext} className="h-2" />
                  <div className="text-xs text-gray-500">
                    Keep up the great work! 🌟
                  </div>
                </div>
              )}

              {currentUser.rank === 1 && (
                <div className="text-center py-2">
                  <span className="text-sm font-medium text-yellow-700">
                    🎉 You're #1 this week!
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Footer Stats */}
          <div className="flex justify-between items-center text-xs text-gray-500 pt-2 border-t border-indigo-100">
            <span>{totalUsers} participants</span>
            <span>Updates weekly</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default LeaderboardWidget;
