import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import {
  ThumbsUp,
  ThumbsDown,
  Heart,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import LanguageSelector from "./LanguageSelector";

interface WeeklyUpdateFormProps {
  clientName?: string;
  isCaregiver?: boolean;
  onSubmit?: (updateData: any) => void;
  completedExercises?: string[];
}

const WeeklyUpdateForm: React.FC<WeeklyUpdateFormProps> = ({
  clientName = "Friend",
  isCaregiver = false,
  onSubmit = () => {},
  completedExercises = [
    "Seated Ankle Circles",
    "Gentle Neck Stretches",
    "Chair-Supported Balance",
    "Seated Marching",
    "Shoulder Rolls",
  ],
}) => {
  const [updateData, setUpdateData] = useState({
    exerciseFeedback: {} as { [key: string]: string },
    painAreas: "" as string,
    whatFeltGood: "" as string,
    additionalNotes: "" as string,
  });

  const handleExerciseFeedback = (exercise: string, feedback: string) => {
    setUpdateData({
      ...updateData,
      exerciseFeedback: {
        ...updateData.exerciseFeedback,
        [exercise]: feedback,
      },
    });
  };

  const handleSubmit = () => {
    onSubmit(updateData);
  };

  const subjectName = isCaregiver ? clientName : "you";
  const possessiveName = isCaregiver ? `${clientName}'s` : "your";

  return (
    <div className="bg-white min-h-screen p-4 md:p-8 relative">
      <LanguageSelector />
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center flex items-center justify-center gap-2">
            <span>📝</span>
            Weekly Update
            {isCaregiver && (
              <Badge variant="secondary" className="ml-2">
                for {clientName}
              </Badge>
            )}
          </CardTitle>
          <p className="text-xl text-center text-muted-foreground">
            Help us improve {possessiveName} exercise routine by sharing how{" "}
            {subjectName} felt this week
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* What exercises did you do? */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <span>🏃‍♀️</span>
              What exercises{" "}
              {isCaregiver ? `did ${clientName} do` : "did you do"} this week?
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {completedExercises.map((exercise, index) => (
                <Card key={index} className="p-6">
                  <h4 className="font-semibold text-xl mb-4">{exercise}</h4>
                  <RadioGroup
                    value={updateData.exerciseFeedback[exercise] || ""}
                    onValueChange={(value) =>
                      handleExerciseFeedback(exercise, value)
                    }
                    className="grid grid-cols-2 md:grid-cols-4 gap-4"
                  >
                    <div className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                      <RadioGroupItem
                        value="loved"
                        id={`${exercise}-loved`}
                        className="h-6 w-6"
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor={`${exercise}-loved`}
                          className="text-lg font-medium cursor-pointer flex items-center gap-2"
                        >
                          <Heart className="h-5 w-5 text-red-500" />
                          Loved it!
                        </Label>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                      <RadioGroupItem
                        value="liked"
                        id={`${exercise}-liked`}
                        className="h-6 w-6"
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor={`${exercise}-liked`}
                          className="text-lg font-medium cursor-pointer flex items-center gap-2"
                        >
                          <ThumbsUp className="h-5 w-5 text-green-500" />
                          Liked it
                        </Label>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg hover:border-orange-300 transition-colors">
                      <RadioGroupItem
                        value="difficult"
                        id={`${exercise}-difficult`}
                        className="h-6 w-6"
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor={`${exercise}-difficult`}
                          className="text-lg font-medium cursor-pointer flex items-center gap-2"
                        >
                          <AlertTriangle className="h-5 w-5 text-orange-500" />
                          Too hard
                        </Label>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg hover:border-red-300 transition-colors">
                      <RadioGroupItem
                        value="painful"
                        id={`${exercise}-painful`}
                        className="h-6 w-6"
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor={`${exercise}-painful`}
                          className="text-lg font-medium cursor-pointer flex items-center gap-2"
                        >
                          <ThumbsDown className="h-5 w-5 text-red-500" />
                          It hurt
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          {/* What hurt or felt uncomfortable? */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <span>🩹</span>
              Did anything hurt or feel uncomfortable?
            </h3>
            <p className="text-lg text-muted-foreground">
              Tell us about any pain, soreness, or discomfort{" "}
              {isCaregiver ? `${clientName} felt` : "you felt"} this week.
            </p>
            <Textarea
              value={updateData.painAreas}
              onChange={(e) =>
                setUpdateData({ ...updateData, painAreas: e.target.value })
              }
              placeholder={`For example: "My knees were a bit sore after the standing exercises" or "No pain this week!"`}
              className="text-lg p-4 min-h-[120px]"
            />
          </div>

          <Separator />

          {/* What felt good? */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <span>✨</span>
              What felt good this week?
            </h3>
            <p className="text-lg text-muted-foreground">
              Share anything positive - exercises{" "}
              {isCaregiver ? `${clientName} enjoyed` : "you enjoyed"},
              improvements{" "}
              {isCaregiver ? `${clientName} noticed` : "you noticed"}, or how{" "}
              {isCaregiver ? `${clientName} felt` : "you felt"} after moving.
            </p>
            <Textarea
              value={updateData.whatFeltGood}
              onChange={(e) =>
                setUpdateData({ ...updateData, whatFeltGood: e.target.value })
              }
              placeholder={`For example: "The shoulder rolls felt really good" or "I felt more energetic after the exercises"`}
              className="text-lg p-4 min-h-[120px]"
            />
          </div>

          <Separator />

          {/* Anything else? */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <span>💭</span>
              Anything else {isCaregiver
                ? `about ${clientName}`
                : "about you"}{" "}
              this week?
            </h3>
            <p className="text-lg text-muted-foreground">
              Share anything else on your mind - how{" "}
              {isCaregiver ? `${clientName} felt` : "you felt"}, what{" "}
              {isCaregiver ? `${clientName} would` : "you'd"} like to try, or
              any other thoughts.
            </p>
            <Textarea
              value={updateData.additionalNotes}
              onChange={(e) =>
                setUpdateData({
                  ...updateData,
                  additionalNotes: e.target.value,
                })
              }
              placeholder={`For example: "I'd like to try some balance exercises" or "The exercises are helping me sleep better"`}
              className="text-lg p-4 min-h-[120px]"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-6">
            <Button
              onClick={handleSubmit}
              className="text-xl py-6 px-12 bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="h-6 w-6 mr-2" />
              Submit Weekly Update
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WeeklyUpdateForm;
