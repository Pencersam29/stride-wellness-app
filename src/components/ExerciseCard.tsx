import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Clock, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExerciseCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  duration: string;
  category: "balance" | "mobility" | "cognition" | "all";
  personalizedReason?: string;
  onComplete?: (id: string) => void;
  onFavorite?: (id: string) => void;
  onTryLater?: (id: string) => void;
  onCardClick?: (id: string) => void;
  isFavorite?: boolean;
  isCompleted?: boolean;
}

const ExerciseCard = ({
  id = "1",
  title = "Seated Ankle Rotations",
  description = "Gentle ankle movements to improve circulation and joint mobility while seated.",
  imageUrl = "",
  duration = "1 min",
  category = "mobility",
  personalizedReason = "Perfect for improving ankle flexibility and circulation while seated",
  onComplete = () => {},
  onFavorite = () => {},
  onTryLater = () => {},
  onCardClick = () => {},
  isFavorite = false,
  isCompleted = false,
}: ExerciseCardProps) => {
  const handleCardClick = () => {
    console.log("Exercise card clicked:", id, title);
    onCardClick(id);
  };
  const getCategoryColor = () => {
    switch (category) {
      case "balance":
        return "bg-green-100 text-green-800 border-green-200";
      case "mobility":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cognition":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "all":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getCategoryEmoji = () => {
    switch (category) {
      case "balance":
        return "🟩";
      case "mobility":
        return "🟨";
      case "cognition":
        return "🟦";
      case "all":
        return "🟪";
      default:
        return "⬜";
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="h-full bg-background"
    >
      <Card
        className="h-full flex flex-col overflow-hidden border-2 cursor-pointer shadow-md hover:shadow-lg transition-shadow"
        onClick={handleCardClick}
      >
        <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 h-48 flex items-center justify-center overflow-hidden">
          {imageUrl &&
          imageUrl !== "" &&
          !imageUrl.includes("undefined") &&
          imageUrl.startsWith(
            "https://oaidalleapiprodscus.blob.core.windows.net",
          ) ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover rounded-t-lg"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                console.log("AI-generated image failed to load:", imageUrl);
              }}
              onLoad={() => {
                console.log(
                  "AI-generated image loaded successfully:",
                  imageUrl,
                );
              }}
            />
          ) : (
            <div className="text-center animate-pulse">
              <div className="text-3xl mb-2">🎨</div>
              <div className="text-base font-medium text-gray-700">
                AI creating your personalized exercise image...
              </div>
              <div className="text-sm text-gray-500 mt-1">
                This may take a moment
              </div>
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge
              className={`text-sm font-medium px-2 py-1 ${getCategoryColor()}`}
            >
              {getCategoryEmoji()}{" "}
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Badge>
          </div>
          {isCompleted && (
            <div className="absolute top-2 left-2">
              <Badge
                variant="secondary"
                className="bg-green-500 text-white border-none"
              >
                Completed
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="flex-grow p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-semibold">{title}</h3>
            <span className="text-sm text-muted-foreground flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {duration}
            </span>
          </div>
          <p className="text-muted-foreground text-base mb-3">{description}</p>

          {/* Personalized Reason */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-3 mb-2">
            <div className="flex items-start gap-2">
              <span className="text-sm">💡</span>
              <div>
                <p className="text-sm font-medium text-blue-800 mb-1">
                  Why this works for you:
                </p>
                <p className="text-xs text-blue-700 leading-relaxed">
                  {personalizedReason}
                </p>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 gap-2 flex justify-between">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-base"
            onClick={(e) => {
              e.stopPropagation();
              onComplete(id);
            }}
          >
            <CheckCircle className="h-5 w-5 mr-1" />
            Complete
          </Button>

          <Button
            variant={isFavorite ? "secondary" : "outline"}
            size="sm"
            className={`flex-1 text-base ${isFavorite ? "bg-pink-100 text-pink-800 hover:bg-pink-200" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onFavorite(id);
            }}
          >
            <Heart
              className={`h-5 w-5 mr-1 ${isFavorite ? "fill-current" : ""}`}
            />
            {isFavorite ? "Favorited" : "Favorite"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-base"
            onClick={(e) => {
              e.stopPropagation();
              onTryLater(id);
            }}
          >
            <Clock className="h-5 w-5 mr-1" />
            Try Later
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ExerciseCard;
