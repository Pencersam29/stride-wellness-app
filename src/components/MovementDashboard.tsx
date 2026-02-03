import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Star,
  Clock,
  CheckCircle,
  Award,
  Flame,
  Zap,
  Target,
  Trophy,
  Gift,
  Sparkles,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Meh,
} from "lucide-react";
import { motion } from "framer-motion";
import ExerciseCard from "./ExerciseCard";
import WeeklyUpdateForm from "./WeeklyUpdateForm";
import LeaderboardWidget from "./LeaderboardWidget";

interface MovementDashboardProps {
  userName?: string;
  userGoals?: string[];
  streakCount?: number;
  completedExercises?: number;
  exercises?: Exercise[];
  fontSize?: string;
  userQuizData?: any;
  onExerciseSelect?: (exercise: Exercise) => void;
  userRole?: "older-adult" | "caregiver";
  clientData?: {
    id: string;
    name: string;
    age: number;
    lastActivity?: string;
    streak: number;
    missedDays: number;
    difficultExercises: string[];
    painfulExercises: string[];
    goals: string[];
    limitations: string[];
    activityHistory: {
      date: string;
      exercisesCompleted: number;
      mood?: "good" | "okay" | "difficult";
      notes?: string;
    }[];
    doctorNotes?: string;
    physioNotes?: string;
  }[];
  onClientSelect?: (clientId: string) => void;
  selectedClientId?: string;
  dailyNote?: string;
}

interface Exercise {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  steps: string[];
  duration: string;
  category: "balance" | "mobility" | "cognition";
  personalizedReason?: string;
  expectedOutcome?: string;
  completed?: boolean;
  favorite?: boolean;
  savedForLater?: boolean;
}

const MovementDashboard: React.FC<MovementDashboardProps> = ({
  userName = "Friend",
  userGoals = ["Balance", "Mobility", "Cognition"],
  streakCount = 3,
  completedExercises = 12,
  fontSize = "text-lg",
  userQuizData,
  onExerciseSelect = () => {},
  exercises = [],
  userRole = "older-adult",
  clientData = [],
  onClientSelect = () => {},
  selectedClientId = "",
  dailyNote = "",
}) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [localExercises, setLocalExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [exerciseImages, setExerciseImages] = useState<{
    [key: string]: string;
  }>({});
  const [showClientToggle, setShowClientToggle] = useState<boolean>(false);
  const [brainGame, setBrainGame] = useState<any>(null);
  const [brainGameActive, setBrainGameActive] = useState<boolean>(false);
  const [brainGameStep, setBrainGameStep] = useState<number>(0);
  const [brainGameScore, setBrainGameScore] = useState<number>(0);
  const [brainGameCompleted, setBrainGameCompleted] = useState<boolean>(false);
  const [userAnswer, setUserAnswer] = useState<string>("");
  const [gameItems, setGameItems] = useState<string[]>([]);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [colorSequence, setColorSequence] = useState<string[]>([]);
  const [userColorSequence, setUserColorSequence] = useState<string[]>([]);
  const [showingSequence, setShowingSequence] = useState<boolean>(false);

  // Generate personalized exercises based on quiz data using OpenAI API
  const generatePersonalizedExercises = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log(
        "Generating personalized exercises for user data:",
        userQuizData,
      );

      // Get API key from environment
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

      console.log("API Key available:", apiKey ? "Yes" : "No");
      console.log(
        "API Key starts with sk-:",
        apiKey?.startsWith("sk-") ? "Yes" : "No",
      );
      console.log("Environment variables:", import.meta.env);

      if (!apiKey) {
        throw new Error("OpenAI API key not found");
      }

      console.log("Using OpenAI API to generate exercises...");

      // Enhanced user profile data for better personalization
      const userProfile = {
        age: userQuizData?.age || "65-75",
        nickname: userQuizData?.nickname || "Friend",
        activityLevel: userQuizData?.activityLevel || "rarely",
        healthConditions: {
          diabetes: userQuizData?.healthConditions?.diabetes || false,
          heartDisease: userQuizData?.healthConditions?.heartDisease || false,
          highBloodPressure:
            userQuizData?.healthConditions?.highBloodPressure || false,
          osteoporosis: userQuizData?.healthConditions?.osteoporosis || false,
          arthritis: userQuizData?.healthConditions?.arthritis || false,
          parkinsons: userQuizData?.healthConditions?.parkinsons || false,
          stroke: userQuizData?.healthConditions?.stroke || false,
          none: userQuizData?.healthConditions?.none || false,
        },
        painAreas: {
          knees: userQuizData?.painAreas?.knees || false,
          hips: userQuizData?.painAreas?.hips || false,
          back: userQuizData?.painAreas?.back || false,
          shoulders: userQuizData?.painAreas?.shoulders || false,
          neck: userQuizData?.painAreas?.neck || false,
          balanceIssues: userQuizData?.painAreas?.balanceIssues || false,
          fallHistory: userQuizData?.painAreas?.fallHistory || false,
          none: userQuizData?.painAreas?.none || false,
        },
        exercisePreferences: {
          walking: userQuizData?.exercisePreferences?.walking || false,
          stretching: userQuizData?.exercisePreferences?.stretching || false,
          taiChi: userQuizData?.exercisePreferences?.taiChi || false,
          strengthening:
            userQuizData?.exercisePreferences?.strengthening || false,
          cardio: userQuizData?.exercisePreferences?.cardio || false,
          balance: userQuizData?.exercisePreferences?.balance || false,
          dancing: userQuizData?.exercisePreferences?.dancing || false,
          seatedWorkouts:
            userQuizData?.exercisePreferences?.seatedWorkouts || false,
        },
        equipment: {
          sturdyChair: userQuizData?.equipment?.sturdyChair || false,
          resistanceBands: userQuizData?.equipment?.resistanceBands || false,
          lightWeights: userQuizData?.equipment?.lightWeights || false,
          stepOrStairs: userQuizData?.equipment?.stepOrStairs || false,
          none: userQuizData?.equipment?.none || false,
        },
        energyLevel: userQuizData?.energyLevel || "moderate",
        preferredTime: userQuizData?.preferredTime || "morning",
        shortTermAspiration: userQuizData?.shortTermAspiration || "",
        longTermAspiration: userQuizData?.longTermAspiration || "",
        hobbiesInterests: userQuizData?.hobbiesInterests || "",
        specialConsiderations: userQuizData?.specialConsiderations || "",
      };

      // Use OpenAI API to generate personalized workouts
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
              {
                role: "system",
                content:
                  'You are a certified senior fitness specialist and physical therapist with 20+ years of experience. Create 1 HIGHLY PERSONALIZED exercise and 1 SIMPLE brain game for older adults (65+) based on their specific quiz responses. CRITICAL: Integrate their hobbies and interests into exercise names and instructions to boost motivation and enjoyment. For the brain game, make it VERY SIMPLE (3-4 steps max) and integrate their interests directly into the game mechanics, not just the title. Return ONLY valid JSON in this exact format: {"exercises": [{"id": "1", "name": "Interest-Integrated Exercise Name (e.g., Gardener\'s Back Stretch, Golfer\'s Balance Booster)", "description": "Detailed 2-sentence description explaining benefits and target areas with interest connection", "steps": ["Step 1: Detailed instruction with posture cues and interest reference", "Step 2: Movement instruction with breathing and interest motivation", "Step 3: Hold/repeat instruction with timing", "Step 4: Safety reminder and form check", "Step 5: Progression or modification option", "Step 6: Cool down or transition instruction with interest connection"], "duration": "1-3 min", "category": "balance|mobility|cognition", "imageUrl": "https://www.nia.nih.gov/sites/default/files/inline-images/seated-ankle-exercise.jpg", "personalizedReason": "Based on your quiz responses, this exercise directly addresses [specific condition/goal/pain area] you mentioned. It will help with [specific daily challenge] and supports your [specific preference/goal]. The [interest] connection makes this exercise more enjoyable and relevant to your lifestyle.", "expectedOutcome": "After 2-3 weeks, you should notice [specific measurable improvement] which will help you [specific daily life benefit and interest-related activity]."}], "brainGame": {"id": "brain-1", "name": "Interest-Connected Brain Game (e.g., Garden Planning, Recipe Memory, Travel Memories)", "description": "A simple cognitive exercise that connects to your interests", "gameType": "memory|counting|naming|visualization", "gameItems": ["item1", "item2", "item3", "item4", "item5"], "instructions": ["Step 1: Simple instruction", "Step 2: Simple action", "Step 3: Simple recall or response"], "duration": "1-2 min", "category": "cognition", "personalizedReason": "This brain game uses your interest in [specific interest] to make cognitive exercise enjoyable and meaningful.", "expectedOutcome": "Regular practice will help maintain memory and mental sharpness while connecting to what you love."}}. BRAIN GAME EXAMPLES: If gardening → game about remembering flower planting order or garden tool names. If cooking → remembering recipe ingredients or kitchen items. If reading → remembering book titles or authors. If music → remembering song titles or instruments. If travel → remembering places visited or landmarks. Make the game items directly related to their interests. Keep it SIMPLE - max 5 items to remember, 3 steps total. Use ONLY high-quality, accurate images from reliable sources. If they have knee pain, include knee-friendly exercises. If they chose balance as a goal, prioritize balance exercises. If they prefer seated workouts, include more seated options. If they have equipment, use it. Make the exercises match their energy level and activity preferences exactly. IMPORTANT: If the user does not have a sturdy chair available, do NOT include any seated exercises - only provide standing, walking, or floor-based exercises that do not require sitting. CRITICAL WHEELCHAIR REQUIREMENT: If the user uses a wheelchair (mobilityAids.wheelchair is true), do NOT create any exercises that involve leg movements, standing, walking, or weight-bearing on legs. Focus ONLY on upper body, core, and seated exercises that can be performed safely from a wheelchair.',
              },
              {
                role: "user",
                content: `Create 1 highly personalized exercise and 1 brain game for this senior with these EXACT quiz responses: ${JSON.stringify(userProfile)}. 

IMPORTANT PERSONALIZATION RULES:
- If they have pain in specific areas (knees, back, etc.), create exercises that avoid or help those areas
- If they selected specific exercise preferences (walking, stretching, tai chi, etc.), prioritize those types
- If they have equipment available, create exercises that use that equipment
- If they chose specific goals (balance, mobility, cognition), weight the exercises toward those categories
- If they have health conditions, ensure exercises are safe for those conditions
- Match their energy level (low/moderate/high) with appropriate intensity
- If they prefer seated workouts, include more seated exercises
- CRITICAL: If the user does NOT have a sturdy chair available (equipment.sturdyChair is false), do NOT create any seated exercises. Only provide standing, walking, or floor-based exercises that do not require sitting.
- WHEELCHAIR USERS: If the user uses a wheelchair (mobilityAids.wheelchair is true), create ONLY upper body, core, and seated exercises that can be performed safely from a wheelchair. Do NOT include any exercises involving leg movements, standing, walking, or weight-bearing on legs.
- INTEREST INTEGRATION: Subtly weave their hobbies/interests (${userProfile.hobbiesInterests}) into both the exercise and brain game names and instructions. Examples: If they like gardening, name an exercise "Gardener's Lower Back Release" with instruction "This gentle twist keeps your back strong for tending to your plants with ease." For brain games, create "Garden Memory Challenge" where they visualize planting sequences. If they enjoy golf, create "Golfer's Balance Booster" with "Imagine your steady stance before driving down the fairway" and "Golf Course Memory Walk" brain game. Keep integration natural and motivating.

Create content that feels like it was designed specifically for this person based on their exact responses and interests.`,
              },
            ],
            max_tokens: 1500,
            temperature: 0.3,
          }),
        },
      );

      console.log("API Response status:", response.status);
      console.log("API Response headers:", response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API Error:", response.status, errorText);
        console.error("Full response:", response);

        // Check for specific error types
        if (response.status === 401) {
          throw new Error("Invalid API key - please check your OpenAI API key");
        } else if (response.status === 429) {
          throw new Error("API rate limit exceeded - please try again later");
        } else if (response.status >= 500) {
          throw new Error(
            "OpenAI service temporarily unavailable - please try again later",
          );
        } else {
          throw new Error(
            `API request failed: ${response.status} - ${errorText}`,
          );
        }
      }

      const data = await response.json();
      console.log("API Response:", data);

      const content = data.choices?.[0]?.message?.content;
      if (!content) {
        throw new Error("No content in API response");
      }

      console.log("Raw API content:", content);

      // Clean and parse the JSON response
      let cleanContent = content.trim();
      // Remove markdown code blocks if present
      cleanContent = cleanContent.replace(/```json\s*|```\s*/g, "");
      // Remove any leading/trailing whitespace
      cleanContent = cleanContent.trim();

      console.log("Cleaned content:", cleanContent);

      const parsedContent = JSON.parse(cleanContent);
      console.log("Parsed content:", parsedContent);

      if (
        parsedContent.exercises &&
        Array.isArray(parsedContent.exercises) &&
        parsedContent.exercises.length > 0 &&
        parsedContent.brainGame
      ) {
        // Use a high-quality stock photo for all exercises to save costs
        const stockImageUrl =
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80";

        // Ensure each exercise has required fields with enhanced validation
        const validExercises = parsedContent.exercises.map((ex, index) => {
          // Generate personalized reason based on user's survey data if not provided
          const generatePersonalizedReason = () => {
            const goals = userProfile?.primaryGoals || [];
            const challenges = userProfile?.dailyChallenges || [];
            const mobility = userProfile?.mobilityIssues || [];

            let reason = `Based on your survey responses, this exercise is perfect for you because `;

            if (goals.includes("Balance") && ex.category === "balance") {
              reason += `you identified balance as a primary goal. `;
            }
            if (goals.includes("Mobility") && ex.category === "mobility") {
              reason += `you want to improve your mobility and flexibility. `;
            }
            if (goals.includes("Cognition") && ex.category === "cognition") {
              reason += `you're focused on maintaining cognitive sharpness. `;
            }

            if (
              challenges.includes("Getting up from chairs") &&
              ex.category === "balance"
            ) {
              reason += `It will help with your challenge of getting up from chairs by strengthening your leg muscles and improving stability. `;
            }
            if (
              challenges.includes("Walking stairs") &&
              ex.category === "mobility"
            ) {
              reason += `This addresses your difficulty with stairs by improving leg strength and joint mobility. `;
            }

            return (
              reason +
              `This exercise is tailored to your ${userProfile?.activityLevel || "current"} fitness level.`
            );
          };

          const generateExpectedOutcome = () => {
            const timeframe = "2-3 weeks";
            let outcome = `After ${timeframe} of regular practice, you should notice `;

            switch (ex.category) {
              case "balance":
                outcome += `improved stability when standing and walking, making you feel more confident and reducing fall risk. This will help you navigate daily activities like getting up from chairs and walking on uneven surfaces with greater ease.`;
                break;
              case "mobility":
                outcome += `increased flexibility and range of motion in your joints, making daily movements feel smoother and less stiff. You'll find activities like reaching for items, bending, and climbing stairs become more comfortable.`;
                break;
              case "cognition":
                outcome += `sharper mental focus and better hand-eye coordination, which will help with daily tasks requiring concentration and fine motor skills like writing, cooking, and using technology.`;
                break;
              default:
                outcome += `overall improvements in strength, flexibility, and confidence in your daily activities.`;
            }

            return outcome;
          };

          return {
            id: ex.id || `personalized-${index + 1}`,
            name: ex.name || `Personalized Exercise ${index + 1}`,
            description:
              ex.description ||
              "A carefully selected exercise designed for your specific needs and abilities.",
            steps:
              Array.isArray(ex.steps) && ex.steps.length >= 4
                ? ex.steps
                : [
                    "Sit or stand in a comfortable, stable position with good posture.",
                    "Begin the movement slowly and controlled, focusing on proper form.",
                    "Breathe naturally throughout the exercise, never holding your breath.",
                    "Complete the movement with intention, feeling the muscles working.",
                    "Rest between repetitions if needed, listening to your body.",
                    "Finish with a gentle stretch or return to starting position.",
                  ],
            duration: ex.duration || "2-3 min",
            category: ["balance", "mobility", "cognition"].includes(ex.category)
              ? ex.category
              : "balance",
            imageUrl: stockImageUrl,
            personalizedReason:
              ex.personalizedReason || generatePersonalizedReason(),
            expectedOutcome: ex.expectedOutcome || generateExpectedOutcome(),
            completed: false,
            favorite: false,
            savedForLater: false,
          };
        });

        // Create age-appropriate, engaging brain games
        const createBrainGames = () => {
          const interests =
            userProfile.hobbiesInterests || "reading, gardening";
          const interestWords = interests
            .toLowerCase()
            .split(/[,\s]+/)
            .filter((word) => word.length > 2);
          const primaryInterest = interestWords[0] || "gardening";

          // Adjust difficulty based on age - simpler for older adults
          const userAge = parseInt(userProfile.age?.split("-")[0]) || 70;
          const isOlderAdult = userAge >= 75;
          const maxItems = isOlderAdult ? 4 : 5; // Fewer items for older adults

          // Create interest-specific content
          const getInterestContent = (interest) => {
            const contentMap = {
              gardening: {
                items: [
                  "rose",
                  "tulip",
                  "daisy",
                  "sunflower",
                  "lily",
                  "orchid",
                  "peony",
                  "iris",
                ],
                tools: [
                  "shovel",
                  "watering can",
                  "pruners",
                  "gloves",
                  "rake",
                  "trowel",
                ],
                colors: ["pink", "yellow", "red", "purple", "white", "orange"],
                story:
                  "You're planning your dream garden for spring. You want to plant roses by the fence, tulips along the walkway, and daisies in the center bed. The morning sun will hit the roses first, then spread across the tulips by noon.",
              },
              cooking: {
                items: [
                  "tomato",
                  "onion",
                  "garlic",
                  "basil",
                  "pepper",
                  "carrot",
                  "potato",
                  "celery",
                ],
                tools: [
                  "knife",
                  "cutting board",
                  "pot",
                  "pan",
                  "spoon",
                  "whisk",
                ],
                colors: ["red", "green", "yellow", "orange", "brown", "white"],
                story:
                  "You're making your famous vegetable soup. First, you dice the onions and garlic, then add carrots and celery. The tomatoes go in last with fresh basil from your garden.",
              },
              reading: {
                items: [
                  "mystery",
                  "romance",
                  "history",
                  "biography",
                  "poetry",
                  "cookbook",
                  "travel",
                  "memoir",
                ],
                tools: [
                  "bookmark",
                  "glasses",
                  "lamp",
                  "chair",
                  "tea",
                  "notebook",
                ],
                colors: ["blue", "green", "red", "gold", "brown", "black"],
                story:
                  "You're organizing your home library. The mysteries go on the top shelf, biographies in the middle, and your favorite poetry books within easy reach by your reading chair.",
              },
              music: {
                items: [
                  "piano",
                  "guitar",
                  "violin",
                  "drums",
                  "flute",
                  "trumpet",
                  "saxophone",
                  "harmonica",
                ],
                tools: [
                  "sheet music",
                  "metronome",
                  "stand",
                  "bow",
                  "picks",
                  "tuner",
                ],
                colors: ["gold", "silver", "black", "brown", "red", "blue"],
                story:
                  "You're setting up for a small concert. The piano needs to be center stage, with the guitar and violin to the right, and the drums in the back corner.",
              },
              travel: {
                items: [
                  "Paris",
                  "London",
                  "Rome",
                  "Tokyo",
                  "Sydney",
                  "Cairo",
                  "New York",
                  "Barcelona",
                ],
                tools: [
                  "suitcase",
                  "camera",
                  "map",
                  "passport",
                  "guidebook",
                  "tickets",
                ],
                colors: ["blue", "green", "red", "yellow", "purple", "orange"],
                story:
                  "You're planning your dream European tour. You'll start in London, then take the train to Paris, fly to Rome, and end your journey in beautiful Barcelona.",
              },
              family: {
                items: [
                  "grandchild",
                  "daughter",
                  "son",
                  "spouse",
                  "sibling",
                  "cousin",
                  "nephew",
                  "niece",
                ],
                tools: [
                  "photo album",
                  "phone",
                  "letters",
                  "gifts",
                  "recipes",
                  "stories",
                ],
                colors: ["pink", "blue", "yellow", "green", "red", "purple"],
                story:
                  "You're preparing for the big family reunion. Your daughter is bringing her famous apple pie, your son is organizing games, and the grandchildren can't wait to hear your stories.",
              },
              sports: {
                items: [
                  "golf",
                  "tennis",
                  "swimming",
                  "walking",
                  "bowling",
                  "fishing",
                  "dancing",
                  "yoga",
                ],
                tools: ["clubs", "racket", "goggles", "shoes", "ball", "rod"],
                colors: ["green", "white", "blue", "red", "yellow", "black"],
                story:
                  "You're getting ready for your weekly golf game. You check your clubs, grab your favorite hat, and head to the first tee where your friends are waiting.",
              },
            };

            return contentMap[interest] || contentMap.gardening;
          };

          const content = getInterestContent(primaryInterest);

          const engagingGames = [
            {
              id: "memory-garden",
              name: `${primaryInterest.charAt(0).toUpperCase() + primaryInterest.slice(1)} Memory Game`,
              description: `A simple memory game featuring items you love!`,
              gameType: "interactive-memory",
              instructions: [
                `Look at these ${primaryInterest}-related items`,
                "Try to remember each one",
                "Then click the ones you remember!",
              ],
              gameItems: content.items.slice(0, 4), // Always 4 items for simplicity
              duration: "2-3 min",
              interactiveElements: {
                showSequence: true,
                clickable: true,
                visual: "grid",
              },
            },
            {
              id: "story-adventure",
              name: `${primaryInterest.charAt(0).toUpperCase() + primaryInterest.slice(1)} Story Adventure`,
              description:
                "Follow along with a personalized story and answer questions!",
              gameType: "story-interactive",
              instructions: [
                "Read the story about your favorite activity",
                "Pay attention to the details",
                "Answer fun questions about what happened",
              ],
              gameItems: [content.story],
              duration: "3-4 min",
              storyQuestions: [
                "What was the first thing mentioned in the story?",
                "Where did the main action take place?",
                "What was the final step or outcome?",
              ],
            },
            {
              id: "color-symphony",
              name: `${primaryInterest.charAt(0).toUpperCase() + primaryInterest.slice(1)} Color Symphony`,
              description:
                "Watch colors dance and repeat the beautiful pattern!",
              gameType: "color-sequence",
              instructions: [
                "Watch the colors light up in sequence",
                "Listen to the gentle sounds (optional)",
                "Click the colors back in the same order",
              ],
              gameItems: content.colors,
              duration: "2-3 min",
              interactiveElements: {
                animated: true,
                sounds: true,
                colorful: true,
              },
            },
            {
              id: "treasure-hunt",
              name: `${primaryInterest.charAt(0).toUpperCase() + primaryInterest.slice(1)} Treasure Hunt`,
              description:
                "Find and match pairs of items from your favorite hobby!",
              gameType: "matching-pairs",
              instructions: [
                "Look at all the cards face down",
                "Click two cards to flip them over",
                "Find matching pairs of items you love!",
              ],
              gameItems: [
                ...content.items.slice(0, Math.min(3, maxItems - 1)),
                ...content.items.slice(0, Math.min(3, maxItems - 1)),
              ], // Pairs - fewer for older adults
              duration: "3-4 min",
              interactiveElements: {
                flipCards: true,
                matching: true,
                celebration: true,
              },
            },
            {
              id: "word-builder",
              name: `${primaryInterest.charAt(0).toUpperCase() + primaryInterest.slice(1)} Word Builder`,
              description:
                "Build words related to your interests - like a crossword puzzle!",
              gameType: "word-building",
              instructions: [
                "Look at the scrambled letters",
                "Form words related to your hobby",
                "Each word you make earns points!",
              ],
              gameItems: content.items.slice(0, Math.min(3, maxItems)),
              duration: "3-4 min",
              interactiveElements: {
                letterTiles: true,
                wordValidation: true,
                scoring: true,
              },
            },
            {
              id: "number-adventure",
              name: `${primaryInterest.charAt(0).toUpperCase() + primaryInterest.slice(1)} Number Adventure`,
              description:
                "Solve fun number puzzles related to your favorite activities!",
              gameType: "number-puzzle",
              instructions: [
                "Look at the number pattern",
                "Think about what comes next",
                "Use your hobby knowledge to help!",
              ],
              gameItems: isOlderAdult
                ? ["2", "4", "6", "?"]
                : ["2", "4", "6", "8", "?"],
              duration: "2-3 min",
              puzzleContext: `If you're planning ${primaryInterest} activities...`,
              interactiveElements: {
                contextual: true,
                progressive: true,
                encouraging: true,
              },
            },
          ];

          // Always use the first (memory) game for simplicity and consistency
          const selectedGame = engagingGames[0];

          return {
            ...selectedGame,
            category: "cognition",
            personalizedReason: `This ${selectedGame.name} is designed just for you! Since you enjoy ${interests}, we've created a brain exercise that connects to what you love. This makes it more enjoyable and helps your brain stay sharp while doing something meaningful.`,
            expectedOutcome: `After playing this game regularly, you'll notice improved memory, better focus, and increased confidence. Plus, you'll have fun thinking about ${primaryInterest} while keeping your mind active and healthy!`,
            motivationalBoost: `Every time you play, you're not just exercising your brain - you're celebrating what you love about ${primaryInterest}!`,
          };
        };

        const brainGame = createBrainGames();

        setLocalExercises(validExercises);
        setBrainGame(brainGame);
        console.log(
          "Successfully loaded",
          validExercises.length,
          "exercises and 1 brain game from API",
        );
      } else {
        throw new Error("Invalid exercise format from API");
      }
    } catch (err) {
      console.error("Error generating exercises:", err);
      console.log("Using default exercises due to error");

      // Provide more specific error messages
      let errorMessage = "";
      if (err instanceof Error) {
        if (err.message.includes("Invalid API key")) {
          errorMessage =
            "Unable to personalize exercises - using default routine instead";
        } else if (err.message.includes("rate limit")) {
          errorMessage =
            "Personalization service busy - using default exercises for now";
        } else if (err.message.includes("service temporarily unavailable")) {
          errorMessage =
            "Personalization temporarily unavailable - showing default exercises";
        } else {
          errorMessage =
            "Using default exercises - personalization will return shortly";
        }
      } else {
        errorMessage =
          "Showing default exercises while we prepare your personalized routine";
      }

      setError(errorMessage);
      const stockImageUrl =
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80";
      const defaultExercises = exercises.map((ex) => ({
        ...ex,
        imageUrl: stockImageUrl,
        completed: false,
        favorite: false,
        savedForLater: false,
      }));
      setLocalExercises(defaultExercises);

      // Create engaging default brain games with better interactivity
      const createDefaultBrainGames = () => {
        const defaultGames = [
          {
            id: "brain-memory-adventure",
            name: "Simple Memory Game",
            description: "Look at 4 friendly items and remember them!",
            gameType: "interactive-memory",
            instructions: [
              "Look at the 4 items below",
              "Try to remember each one",
              "Then click the ones you remember!",
            ],
            gameItems: ["apple", "flower", "book", "cup"],
            interactiveElements: {
              showSequence: true,
              clickable: true,
              visual: "grid",
              encouraging: true,
            },
          },
          {
            id: "brain-color-fun",
            name: "Color Fun",
            description: "Watch 3 bright colors and remember the order!",
            gameType: "color-sequence",
            instructions: [
              "Watch the 3 colors light up one by one",
              "Remember the order they appeared",
              "Click them back in the same order",
            ],
            gameItems: ["red", "blue", "green"],
            interactiveElements: {
              animated: true,
              sounds: false,
              colorful: true,
              celebration: true,
            },
          },
          {
            id: "brain-treasure-hunt",
            name: "Treasure Hunt",
            description: "Find matching pairs in this delightful card game!",
            gameType: "matching-pairs",
            instructions: [
              "Look at the cards face down",
              "Click two cards to flip them over",
              "Find all the matching pairs to win!",
            ],
            gameItems: ["star", "heart", "flower", "star", "heart", "flower"],
            interactiveElements: {
              flipCards: true,
              matching: true,
              celebration: true,
              progressive: true,
            },
          },
          {
            id: "brain-word-builder",
            name: "Word Builder",
            description:
              "Build words from scrambled letters - like a fun puzzle!",
            gameType: "word-building",
            instructions: [
              "Look at the scrambled letters",
              "Drag and drop to form words",
              "Each word you make earns celebration points!",
            ],
            gameItems: ["GARDEN", "FAMILY"],
            interactiveElements: {
              letterTiles: true,
              dragDrop: true,
              wordValidation: true,
              scoring: true,
            },
          },
          {
            id: "brain-story-time",
            name: "Story Time",
            description:
              "Follow a short, heartwarming story and answer questions!",
            gameType: "story-interactive",
            instructions: [
              "Read the short, pleasant story",
              "Pay attention to the happy details",
              "Answer simple questions about what happened",
            ],
            gameItems: [
              "A lovely morning walk through the neighborhood park, where Mrs. Johnson met her friend by the fountain and they shared stories about their grandchildren.",
            ],
            storyQuestions: [
              "Where did Mrs. Johnson take her walk?",
              "Who did she meet at the fountain?",
              "What did they talk about?",
            ],
            interactiveElements: {
              storytelling: true,
              questions: true,
              encouraging: true,
            },
          },
          {
            id: "brain-number-adventure",
            name: "Number Adventure",
            description: "Solve gentle number puzzles with everyday contexts!",
            gameType: "number-puzzle",
            instructions: [
              "Look at the friendly number pattern",
              "Think about what comes next",
              "Use everyday situations to help solve it",
            ],
            gameItems: ["2", "4", "6", "?"],
            puzzleContext: "If you're counting pairs of things...",
            interactiveElements: {
              contextual: true,
              progressive: true,
              encouraging: true,
              celebration: true,
            },
          },
        ];

        const randomIndex = Math.floor(Math.random() * defaultGames.length);
        const selectedGame = defaultGames[randomIndex];

        return {
          ...selectedGame,
          duration: "2-3 min",
          category: "cognition",
          personalizedReason: `This ${selectedGame.name} is designed to be enjoyable and engaging! It helps maintain cognitive function while being fun and interactive. Every click, every correct answer, and every completed game is a victory for your brain health.`,
          expectedOutcome:
            "Regular practice with these engaging brain games will help improve memory, attention, and mental flexibility while bringing joy to your daily routine. You'll feel accomplished and energized after each game!",
          motivationalBoost:
            "Every time you play, you're giving your brain a wonderful workout while having fun!",
        };
      };

      const defaultBrainGame = createDefaultBrainGames();
      setBrainGame(defaultBrainGame);
    } finally {
      setLoading(false);
    }
  };

  // Load exercises when component mounts or quiz data changes
  React.useEffect(() => {
    generatePersonalizedExercises();
  }, [userQuizData]);

  // Calculate progress percentages based on completed exercises in each category
  const balanceProgress =
    Math.round(
      (localExercises.filter((ex) => ex.category === "balance" && ex.completed)
        .length /
        localExercises.filter((ex) => ex.category === "balance").length) *
        100,
    ) || 0;

  const mobilityProgress =
    Math.round(
      (localExercises.filter((ex) => ex.category === "mobility" && ex.completed)
        .length /
        localExercises.filter((ex) => ex.category === "mobility").length) *
        100,
    ) || 0;

  const cognitionProgress =
    Math.round(
      (localExercises.filter(
        (ex) => ex.category === "cognition" && ex.completed,
      ).length /
        localExercises.filter((ex) => ex.category === "cognition").length) *
        100,
    ) || 0;

  // Filter exercises based on active tab
  const filteredExercises =
    activeTab === "all"
      ? localExercises
      : localExercises.filter((exercise) => exercise.category === activeTab);

  // Handle exercise actions
  const handleComplete = (id: string) => {
    setLocalExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, completed: true } : ex)),
    );
  };

  const handleFavorite = (id: string) => {
    setLocalExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, favorite: !ex.favorite } : ex)),
    );
  };

  const handleSaveForLater = (id: string) => {
    setLocalExercises((prev) =>
      prev.map((ex) =>
        ex.id === id ? { ...ex, savedForLater: !ex.savedForLater } : ex,
      ),
    );
  };

  // Get the single recommended exercise
  const recommendedExercise = localExercises[0];

  // Gamification messages based on progress
  const getMotivationalMessage = () => {
    const totalCompleted = localExercises.filter((ex) => ex.completed).length;
    if (totalCompleted === 0) return "🌟 Ready to start your wellness journey?";
    if (totalCompleted < 3) return "🚀 You're building momentum!";
    if (totalCompleted < 6) return "💪 You're on fire! Keep it up!";
    return "🏆 You're a wellness champion!";
  };

  // Calculate level based on completed exercises
  const currentLevel =
    Math.floor(localExercises.filter((ex) => ex.completed).length / 3) + 1;
  const nextLevelProgress =
    (localExercises.filter((ex) => ex.completed).length % 3) * 33.33;

  // Get the display name from userQuizData or fallback to userName prop
  const displayName = userQuizData?.nickname || userQuizData?.name || userName;

  // Mock client data for demonstration
  const mockClientData = [
    {
      id: "client-1",
      name: "Margaret Thompson",
      age: 78,
      lastActivity: "2 hours ago",
      streak: 5,
      missedDays: 1,
      difficultExercises: ["Standing Balance", "Leg Raises"],
      painfulExercises: ["Knee Bends"],
      goals: ["Balance", "Mobility"],
      limitations: ["Knee arthritis", "Uses walker"],
      activityHistory: [
        {
          date: "Today",
          exercisesCompleted: 3,
          mood: "good" as const,
          notes: "Felt strong today",
        },
        { date: "Yesterday", exercisesCompleted: 2, mood: "okay" as const },
        { date: "2 days ago", exercisesCompleted: 4, mood: "good" as const },
      ],
      doctorNotes: "Focus on seated exercises due to recent knee flare-up",
      physioNotes: "Avoid weight-bearing exercises this week",
    },
    {
      id: "client-2",
      name: "Robert Chen",
      age: 82,
      lastActivity: "1 day ago",
      streak: 12,
      missedDays: 0,
      difficultExercises: ["Arm Circles"],
      painfulExercises: [],
      goals: ["Cognition", "Balance"],
      limitations: ["Mild Parkinson's"],
      activityHistory: [
        { date: "Yesterday", exercisesCompleted: 2, mood: "good" as const },
        { date: "2 days ago", exercisesCompleted: 3, mood: "good" as const },
      ],
      physioNotes: "Excellent progress with tremor management exercises",
    },
    {
      id: "client-3",
      name: "Dorothy Williams",
      age: 75,
      lastActivity: "3 days ago",
      streak: 0,
      missedDays: 3,
      difficultExercises: ["Walking", "Standing"],
      painfulExercises: ["Hip Stretches"],
      goals: ["Mobility"],
      limitations: ["Recent hip surgery", "Uses wheelchair"],
      activityHistory: [
        {
          date: "3 days ago",
          exercisesCompleted: 1,
          mood: "difficult" as const,
          notes: "Hip pain",
        },
      ],
      doctorNotes:
        "Post-surgery recovery - seated exercises only for 2 more weeks",
    },
  ];

  // Use mock data if no client data provided
  const effectiveClientData =
    clientData.length > 0 ? clientData : mockClientData;

  // Get selected client data for caregiver view
  const [localSelectedClientId, setLocalSelectedClientId] = useState<string>(
    selectedClientId || "",
  );
  const selectedClient = effectiveClientData.find(
    (client) => client.id === localSelectedClientId,
  );
  const isCaregiver = userQuizData?.userType === "caregiver";

  // Check if user is authorized for caregiver view (only PSWs and physiotherapists)
  const isAuthorizedCaregiver =
    isCaregiver &&
    (userQuizData?.relationship === "psw" ||
      userQuizData?.relationship === "physiotherapist");

  // Initialize selected client and toggle visibility
  React.useEffect(() => {
    if (isAuthorizedCaregiver && effectiveClientData.length > 0) {
      setLocalSelectedClientId(effectiveClientData[0].id);
      setShowClientToggle(effectiveClientData.length > 1);
    }
  }, [isAuthorizedCaregiver, effectiveClientData]);

  // If authorized caregiver view, render caregiver dashboard
  if (isAuthorizedCaregiver) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen p-4 md:p-8">
        {/* Caregiver Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome, {displayName}! 👩‍⚕️
              </h1>
              <p className="text-xl text-muted-foreground">
                Supporting your clients' wellness journey
              </p>
              <Badge variant="secondary" className="mt-2">
                {userQuizData?.relationship === "psw"
                  ? "Personal Support Worker"
                  : userQuizData?.relationship === "physiotherapist"
                    ? "Physiotherapist"
                    : userQuizData?.relationship === "family"
                      ? "Family Caregiver"
                      : userQuizData?.relationship === "friend"
                        ? "Friend/Volunteer"
                        : "Caregiver"}
              </Badge>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">
                {effectiveClientData.length} Clients
              </div>
              <div className="text-sm text-gray-600">Active Care</div>
            </div>
          </div>

          {/* User Toggle for Multiple Clients */}
          {showClientToggle && effectiveClientData.length > 1 && (
            <Card className="mb-6 border-2 border-blue-300 shadow-lg">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-xl flex items-center gap-2 text-blue-800">
                  <span>👥</span>
                  Quick Client Switch
                </CardTitle>
                <p className="text-sm text-blue-600 mt-1">
                  Toggle between your clients to view their progress and manage
                  routines
                </p>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {effectiveClientData.map((client) => (
                    <Button
                      key={client.id}
                      variant={
                        localSelectedClientId === client.id
                          ? "default"
                          : "outline"
                      }
                      onClick={() => setLocalSelectedClientId(client.id)}
                      className={`flex items-center justify-between p-4 h-auto ${
                        localSelectedClientId === client.id
                          ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                          : "hover:border-blue-400 hover:bg-blue-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            localSelectedClientId === client.id ? "🟢" : "⚪"
                          }
                        ></span>
                        <div className="text-left">
                          <div className="font-semibold">{client.name}</div>
                          <div className="text-xs opacity-75">
                            Age {client.age}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {client.streak > 0 && (
                          <Badge
                            variant={
                              localSelectedClientId === client.id
                                ? "secondary"
                                : "default"
                            }
                            className="text-xs"
                          >
                            {client.streak}🔥
                          </Badge>
                        )}
                        {client.missedDays > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {client.missedDays} missed
                          </Badge>
                        )}
                      </div>
                    </Button>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-yellow-800">
                    <span>💡</span>
                    <span>
                      Click on any client above to switch views and manage their
                      personalized routine
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Client List Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <span>👥</span>
                  Your Clients
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {effectiveClientData.map((client) => (
                  <motion.div
                    key={client.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      localSelectedClientId === client.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-300 bg-white"
                    }`}
                    onClick={() => setLocalSelectedClientId(client.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{client.name}</h3>
                      <span className="text-sm text-gray-500">
                        Age {client.age}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-green-600">🔥</span>
                        <span>{client.streak} day streak</span>
                      </div>
                      {client.missedDays > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-orange-500">⚠️</span>
                          <span>{client.missedDays} missed days</span>
                        </div>
                      )}
                      {client.lastActivity && (
                        <div className="text-gray-600">
                          Last: {client.lastActivity}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => console.log("Add new client")}
                >
                  + Add New Client
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {selectedClient ? (
              <div className="space-y-6">
                {/* Client Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <span>📊</span>
                      {selectedClient.name}'s Progress Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="text-2xl font-bold text-green-700">
                          {selectedClient.streak}
                        </div>
                        <div className="text-sm text-green-600">Day Streak</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="text-2xl font-bold text-blue-700">
                          {selectedClient.activityHistory.reduce(
                            (sum, day) => sum + day.exercisesCompleted,
                            0,
                          )}
                        </div>
                        <div className="text-sm text-blue-600">
                          Total Exercises
                        </div>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <div className="text-2xl font-bold text-orange-700">
                          {selectedClient.missedDays}
                        </div>
                        <div className="text-sm text-orange-600">
                          Missed Days
                        </div>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <div className="text-2xl font-bold text-purple-700">
                          {selectedClient.goals.length}
                        </div>
                        <div className="text-sm text-purple-600">
                          Active Goals
                        </div>
                      </div>
                    </div>

                    {/* Goals and Limitations */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <span>🎯</span>
                          Current Goals
                        </h4>
                        <div className="space-y-2">
                          {selectedClient.goals.map((goal, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="mr-2 mb-2"
                            >
                              {goal}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <span>⚠️</span>
                          Limitations to Consider
                        </h4>
                        <div className="space-y-2">
                          {selectedClient.limitations.map(
                            (limitation, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="mr-2 mb-2"
                              >
                                {limitation}
                              </Badge>
                            ),
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Issues and Concerns */}
                    {(selectedClient.difficultExercises.length > 0 ||
                      selectedClient.painfulExercises.length > 0) && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                        <h4 className="text-lg font-semibold mb-3 flex items-center gap-2 text-yellow-800">
                          <span>🚨</span>
                          Attention Needed
                        </h4>
                        {selectedClient.difficultExercises.length > 0 && (
                          <div className="mb-3">
                            <p className="text-sm font-medium text-yellow-700 mb-1">
                              Exercises marked as difficult:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {selectedClient.difficultExercises.map(
                                (exercise, index) => (
                                  <Badge
                                    key={index}
                                    variant="secondary"
                                    className="bg-yellow-100 text-yellow-800"
                                  >
                                    {exercise}
                                  </Badge>
                                ),
                              )}
                            </div>
                          </div>
                        )}
                        {selectedClient.painfulExercises.length > 0 && (
                          <div>
                            <p className="text-sm font-medium text-red-700 mb-1">
                              Exercises causing pain:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {selectedClient.painfulExercises.map(
                                (exercise, index) => (
                                  <Badge
                                    key={index}
                                    variant="secondary"
                                    className="bg-red-100 text-red-800"
                                  >
                                    {exercise}
                                  </Badge>
                                ),
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Exercises Section for Caregiver */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <span>🏃‍♀️</span>
                      {selectedClient.name}'s Exercise Routine
                    </CardTitle>
                    <CardDescription>
                      Personalized exercises based on {selectedClient.name}'s
                      goals and limitations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="flex justify-center items-center p-8">
                        <div className="text-xl">
                          Loading personalized exercises...
                        </div>
                      </div>
                    ) : error ? (
                      <div className="flex justify-center items-center p-8">
                        <div className="text-xl text-red-600">{error}</div>
                      </div>
                    ) : (
                      <div>
                        {/* Recommended Exercise for Client */}
                        {recommendedExercise && (
                          <div className="mb-6">
                            <div className="flex items-center gap-2 mb-4">
                              <Sparkles className="h-5 w-5 text-yellow-500" />
                              <h3 className="text-xl font-bold">
                                Recommended for {selectedClient.name}
                              </h3>
                              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                                Perfect Match!
                              </Badge>
                            </div>
                            <Card className="border-2 border-purple-200">
                              <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 h-48 flex items-center justify-center overflow-hidden">
                                {recommendedExercise.imageUrl &&
                                recommendedExercise.imageUrl !== "" &&
                                !recommendedExercise.imageUrl.includes(
                                  "undefined",
                                ) ? (
                                  <img
                                    src={recommendedExercise.imageUrl}
                                    alt={recommendedExercise.name}
                                    className="w-full h-full object-cover"
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      objectFit: "cover",
                                    }}
                                    onError={(e) => {
                                      console.log(
                                        "Exercise image failed to load:",
                                        recommendedExercise.imageUrl,
                                      );
                                    }}
                                    onLoad={() => {
                                      console.log(
                                        "Exercise image loaded:",
                                        recommendedExercise.imageUrl,
                                      );
                                    }}
                                  />
                                ) : (
                                  <div className="text-center">
                                    <div className="text-5xl mb-3">🎨</div>
                                    <div className="text-xl font-medium text-gray-700">
                                      AI creating your personalized
                                    </div>
                                    <div className="text-xl font-medium text-gray-700">
                                      exercise image...
                                    </div>
                                    <div className="text-base text-gray-500 mt-3">
                                      This may take a moment
                                    </div>
                                  </div>
                                )}
                              </div>
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-3">
                                  <h4 className="text-xl font-bold">
                                    {recommendedExercise.name}
                                  </h4>
                                  <div className="flex items-center text-gray-600">
                                    <Clock className="h-4 w-4 mr-1" />
                                    <span>{recommendedExercise.duration}</span>
                                  </div>
                                </div>
                                <p className="text-gray-600 mb-3">
                                  {recommendedExercise.description}
                                </p>
                                {recommendedExercise.personalizedReason && (
                                  <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-3 rounded-r-lg">
                                    <p className="text-blue-700 text-sm">
                                      <strong>Why this exercise:</strong>{" "}
                                      {recommendedExercise.personalizedReason}
                                    </p>
                                  </div>
                                )}
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                                    onClick={() =>
                                      onExerciseSelect(recommendedExercise)
                                    }
                                  >
                                    <Zap className="h-4 w-4 mr-1" />
                                    View Details
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      handleComplete(recommendedExercise.id)
                                    }
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Mark Complete
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        )}

                        {/* Brain Game Section */}
                        {brainGame && (
                          <div className="mt-8">
                            <div className="flex items-center gap-2 mb-4">
                              <span className="text-2xl">🧠</span>
                              <h3 className="text-xl font-bold">
                                Brain Game for {selectedClient.name}
                              </h3>
                              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                                Cognitive Boost!
                              </Badge>
                            </div>
                            <Card className="border-2 border-blue-200">
                              <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                  <h4 className="text-xl font-bold text-blue-800">
                                    {brainGame.name}
                                  </h4>
                                  <div className="flex items-center text-gray-600">
                                    <Clock className="h-4 w-4 mr-1" />
                                    <span>{brainGame.duration}</span>
                                  </div>
                                </div>
                                <p className="text-gray-600 mb-4">
                                  {brainGame.description}
                                </p>

                                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4 rounded-r-lg">
                                  <h5 className="font-semibold text-blue-800 mb-2">
                                    How to Play:
                                  </h5>
                                  <ol className="list-decimal list-inside space-y-1 text-blue-700">
                                    {brainGame.instructions.map(
                                      (instruction, index) => (
                                        <li key={index} className="text-sm">
                                          {instruction}
                                        </li>
                                      ),
                                    )}
                                  </ol>
                                </div>

                                {brainGame.personalizedReason && (
                                  <div className="bg-purple-50 border-l-4 border-purple-400 p-4 mb-4 rounded-r-lg">
                                    <p className="text-purple-700 text-sm">
                                      <strong>Why this brain game:</strong>{" "}
                                      {brainGame.personalizedReason}
                                    </p>
                                  </div>
                                )}

                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                                    onClick={() =>
                                      console.log("Start brain game")
                                    }
                                  >
                                    <Zap className="h-4 w-4 mr-1" />
                                    Start Brain Game
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      console.log("Mark brain game complete")
                                    }
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Mark Complete
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Professional Notes */}
                {(selectedClient.doctorNotes || selectedClient.physioNotes) && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <span>🩺</span>
                        Professional Guidance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedClient.doctorNotes && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h5 className="font-semibold text-blue-800 mb-2">
                            Doctor's Notes:
                          </h5>
                          <p className="text-blue-700">
                            {selectedClient.doctorNotes}
                          </p>
                        </div>
                      )}
                      {selectedClient.physioNotes && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <h5 className="font-semibold text-green-800 mb-2">
                            Physiotherapist's Notes:
                          </h5>
                          <p className="text-green-700">
                            {selectedClient.physioNotes}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Recent Activity History */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <span>📅</span>
                      Recent Activity History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedClient.activityHistory
                        .slice(0, 7)
                        .map((activity, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <div className="text-sm font-medium">
                                {activity.date}
                              </div>
                              <div className="text-sm text-gray-600">
                                {activity.exercisesCompleted} exercises
                                completed
                              </div>
                              {activity.mood && (
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    activity.mood === "good"
                                      ? "border-green-500 text-green-700"
                                      : activity.mood === "okay"
                                        ? "border-yellow-500 text-yellow-700"
                                        : "border-red-500 text-red-700"
                                  }`}
                                >
                                  {activity.mood === "good"
                                    ? "😊 Good"
                                    : activity.mood === "okay"
                                      ? "😐 Okay"
                                      : "😔 Difficult"}
                                </Badge>
                              )}
                            </div>
                            {activity.notes && (
                              <div className="text-sm text-gray-500 max-w-xs truncate">
                                {activity.notes}
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-4 mb-6">
                  <Button
                    className="flex-1"
                    onClick={() =>
                      console.log(
                        "Generate new routine for",
                        selectedClient.name,
                      )
                    }
                  >
                    Generate New Routine
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      console.log("Print routine for", selectedClient.name)
                    }
                  >
                    Print Weekly Plan
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      console.log("Sync with doctor for", selectedClient.name)
                    }
                  >
                    Sync with Doctor/Physio
                  </Button>
                </div>

                {/* Weekly Update Section - Separate from Exercises */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <span>📝</span>
                      Weekly Update for {selectedClient.name}
                    </CardTitle>
                    <CardDescription>
                      Help us improve {selectedClient.name}'s routine by sharing
                      how they felt about their exercises this week.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <WeeklyUpdateForm
                      clientName={selectedClient.name}
                      isCaregiver={true}
                      onSubmit={(updateData) => {
                        console.log(
                          "Weekly update submitted for",
                          selectedClient.name,
                          updateData,
                        );
                        // Handle update submission
                      }}
                    />
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="h-96 flex items-center justify-center">
                <CardContent className="text-center">
                  <div className="text-6xl mb-4">👥</div>
                  <h3 className="text-2xl font-semibold mb-2">
                    Select a Client
                  </h3>
                  <p className="text-gray-600">
                    Choose a client from the sidebar to view their progress and
                    manage their wellness routine.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Original older adult view (unchanged)
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen p-4 md:p-8">
      {/* Header Section - FIRST */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Welcome back, {displayName}! 👋
            </h1>
            <p className="text-xl text-muted-foreground">
              {getMotivationalMessage()}
            </p>
          </div>
          <motion.div
            className="text-right"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-2xl font-bold text-purple-600">
              Level {currentLevel}
            </div>
            <div className="text-sm text-gray-600">Wellness Warrior</div>
          </motion.div>
        </div>
      </div>

      {/* Recommended Exercise Hero Section - SECOND */}
      {recommendedExercise && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-yellow-500" />
            <h2 className="text-3xl font-bold">Your Personalized Exercise</h2>
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg px-3 py-1">
              Perfect Match!
            </Badge>
          </div>

          <Card className="overflow-hidden border-4 border-purple-300 shadow-2xl hover:shadow-3xl transition-shadow">
            <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 h-80 flex items-center justify-center overflow-hidden">
              {recommendedExercise.imageUrl &&
              recommendedExercise.imageUrl !== "" &&
              !recommendedExercise.imageUrl.includes("undefined") ? (
                <img
                  src={recommendedExercise.imageUrl}
                  alt={recommendedExercise.name}
                  className="w-full h-full object-cover"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    console.log(
                      "Exercise image failed to load:",
                      recommendedExercise.imageUrl,
                    );
                  }}
                  onLoad={() => {
                    console.log(
                      "Exercise image loaded:",
                      recommendedExercise.imageUrl,
                    );
                  }}
                />
              ) : (
                <div className="text-center">
                  <div className="text-5xl mb-3">🎨</div>
                  <div className="text-xl font-medium text-gray-700">
                    AI creating your personalized
                  </div>
                  <div className="text-xl font-medium text-gray-700">
                    exercise image...
                  </div>
                  <div className="text-base text-gray-500 mt-3">
                    This may take a moment
                  </div>
                </div>
              )}
            </div>

            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-purple-800">
                  {recommendedExercise.name}
                </h3>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-6 w-6 mr-2" />
                  <span className="text-xl font-semibold">
                    {recommendedExercise.duration}
                  </span>
                </div>
              </div>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                {recommendedExercise.description}
              </p>

              {/* Personalized Reason */}
              <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6 rounded-r-lg">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <span className="text-3xl">💡</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-semibold text-blue-800 mb-2">
                      Why This Exercise is Perfect for You
                    </h4>
                    <p className="text-blue-700 text-lg leading-relaxed">
                      {recommendedExercise.personalizedReason ||
                        "This exercise is tailored to support your specific wellness goals and needs."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Expected Outcome */}
              {recommendedExercise.expectedOutcome && (
                <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8 rounded-r-lg">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <span className="text-3xl">🎯</span>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-xl font-semibold text-green-800 mb-2">
                        What You Can Expect
                      </h4>
                      <p className="text-green-700 text-lg leading-relaxed">
                        {recommendedExercise.expectedOutcome}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 text-xl py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 font-semibold"
                  onClick={() => onExerciseSelect(recommendedExercise)}
                >
                  <Zap className="h-6 w-6 mr-3" />
                  Start Exercise
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-xl py-4 font-semibold border-2"
                  onClick={() => handleComplete(recommendedExercise.id)}
                >
                  <CheckCircle className="h-6 w-6 mr-3" />
                  Mark Complete
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Metrics Section */}
      <div className="mb-8">
        {/* Impact Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-green-100 to-emerald-100 border-green-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-700">
                {localExercises.filter((ex) => ex.completed).length}
              </div>
              <div className="text-sm text-green-600 font-medium">
                Exercises Completed
              </div>
              <div className="text-xs text-green-500 mt-1">
                Building strength daily
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-100 to-cyan-100 border-blue-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-700">
                {Math.round(
                  localExercises.filter((ex) => ex.completed).length * 2.5 * 10,
                ) / 10}
              </div>
              <div className="text-sm text-blue-600 font-medium">
                Minutes Active
              </div>
              <div className="text-xs text-blue-500 mt-1">
                Improving circulation
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-100 to-violet-100 border-purple-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-700">
                {streakCount}
              </div>
              <div className="text-sm text-purple-600 font-medium">
                Day Streak
              </div>
              <div className="text-xs text-purple-500 mt-1">
                Consistency is key!
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-100 to-amber-100 border-orange-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-700">
                {Math.max(balanceProgress, mobilityProgress, cognitionProgress)}
                %
              </div>
              <div className="text-sm text-orange-600 font-medium">
                Best Progress
              </div>
              <div className="text-xs text-orange-500 mt-1">
                {balanceProgress >= mobilityProgress &&
                balanceProgress >= cognitionProgress
                  ? "Balance leading"
                  : mobilityProgress >= cognitionProgress
                    ? "Mobility leading"
                    : "Cognition leading"}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Personal Impact Message with Aspirations */}
        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🌟</div>
              <div>
                <h3 className="text-xl font-bold text-indigo-800 mb-2">
                  Your Stride Impact, {displayName}
                </h3>
                <p className="text-indigo-700 text-lg leading-relaxed mb-4">
                  {localExercises.filter((ex) => ex.completed).length === 0
                    ? "You're about to start an amazing journey! Each small movement with Stride builds toward better balance, stronger mobility, and sharper thinking."
                    : localExercises.filter((ex) => ex.completed).length < 5
                      ? `Amazing start! You've already invested ${Math.round(localExercises.filter((ex) => ex.completed).length * 2.5 * 10) / 10} minutes in your health. These small movements are strengthening your muscles, improving your balance, and boosting your confidence for daily activities.`
                      : localExercises.filter((ex) => ex.completed).length < 10
                        ? `Fantastic progress! Your ${Math.round(localExercises.filter((ex) => ex.completed).length * 2.5 * 10) / 10} minutes of movement are making a real difference. You're building the foundation for independence, reducing fall risk, and keeping your mind sharp through consistent practice.`
                        : `Outstanding dedication! With ${Math.round(localExercises.filter((ex) => ex.completed).length * 2.5 * 10) / 10} minutes invested in your wellness, you're experiencing the compound benefits of regular movement. Your balance is stronger, your joints are more flexible, and your cognitive function is staying sharp. You're truly living the Stride lifestyle!`}
                </p>
                {/* Subtle Aspiration Integration */}
                {(userQuizData?.shortTermAspiration ||
                  userQuizData?.longTermAspiration) && (
                  <div className="bg-white/50 rounded-lg p-4 border border-indigo-200">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">🎯</span>
                      <span className="text-base font-medium text-indigo-800">
                        Staying strong for what matters to you
                      </span>
                    </div>
                    <div className="text-sm text-indigo-600 space-y-1">
                      {userQuizData?.shortTermAspiration && (
                        <div>
                          • Coming up: {userQuizData.shortTermAspiration}
                        </div>
                      )}
                      {userQuizData?.longTermAspiration && (
                        <div>
                          • Looking ahead: {userQuizData.longTermAspiration}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Level Progress Bar */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Progress to Level {currentLevel + 1}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(nextLevelProgress)}%
            </span>
          </div>
          <Progress value={nextLevelProgress} className="h-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content - Other Exercises */}
        <div className="lg:col-span-3">
          {/* Other Exercises Grid */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-blue-500" />
              More Exercises for You
            </h2>

            {loading ? (
              <div className="flex justify-center items-center p-8">
                <div className="text-xl">
                  Loading your personalized exercise...
                </div>
              </div>
            ) : error ? (
              <div className="flex justify-center items-center p-8">
                <div className="text-xl text-red-600">{error}</div>
              </div>
            ) : (
              <div className="text-center p-8">
                <p className="text-lg text-gray-600">
                  Your personalized exercise is ready above! 🎯
                </p>
              </div>
            )}

            {/* Brain Game Section */}
            {brainGame && (
              <div className="mt-12">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-3xl">🧠</span>
                  <h2 className="text-3xl font-bold">Your Brain Game</h2>
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg px-3 py-1">
                    Cognitive Boost!
                  </Badge>
                </div>

                <Card className="overflow-hidden border-4 border-blue-300 shadow-2xl hover:shadow-3xl transition-shadow">
                  <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 h-32 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-2">🧠</div>
                      <div className="text-xl font-medium text-gray-700">
                        Mental Exercise Time
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-3xl font-bold text-blue-800">
                        {brainGame.name}
                      </h3>
                      <div className="flex items-center text-gray-600">
                        <Clock className="h-6 w-6 mr-2" />
                        <span className="text-xl font-semibold">
                          {brainGame.duration}
                        </span>
                      </div>
                    </div>
                    <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                      {brainGame.description}
                    </p>

                    {/* Instructions */}
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6 rounded-r-lg">
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <span className="text-3xl">📋</span>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-xl font-semibold text-blue-800 mb-3">
                            How to Play
                          </h4>
                          <ol className="list-decimal list-inside space-y-2 text-blue-700 text-lg">
                            {brainGame.instructions.map(
                              (instruction, index) => (
                                <li key={index} className="leading-relaxed">
                                  {instruction}
                                </li>
                              ),
                            )}
                          </ol>
                        </div>
                      </div>
                    </div>

                    {/* Personalized Reason */}
                    {brainGame.personalizedReason && (
                      <div className="bg-purple-50 border-l-4 border-purple-400 p-6 mb-6 rounded-r-lg">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <span className="text-3xl">💡</span>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-xl font-semibold text-purple-800 mb-2">
                              Why This Brain Game is Perfect for You
                            </h4>
                            <p className="text-purple-700 text-lg leading-relaxed">
                              {brainGame.personalizedReason}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Expected Outcome */}
                    {brainGame.expectedOutcome && (
                      <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8 rounded-r-lg">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <span className="text-3xl">🎯</span>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-xl font-semibold text-green-800 mb-2">
                              What You Can Expect
                            </h4>
                            <p className="text-green-700 text-lg leading-relaxed">
                              {brainGame.expectedOutcome}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Motivational Boost Section */}
                    {brainGame.motivationalBoost && (
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <span className="text-3xl">🌟</span>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-xl font-semibold text-yellow-800 mb-2">
                              You've Got This!
                            </h4>
                            <p className="text-yellow-700 text-lg leading-relaxed">
                              {brainGame.motivationalBoost}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {!brainGameActive ? (
                      <div className="flex gap-4">
                        <Button
                          size="lg"
                          className="flex-1 text-xl py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                          onClick={() => {
                            console.log("Starting brain game:", brainGame);

                            // Generate interest-specific items for the brain game FIRST
                            const interests =
                              userQuizData?.hobbiesInterests || "gardening";
                            const interestWords = interests
                              .toLowerCase()
                              .split(/[,\s]+/)
                              .filter((word) => word.length > 2);
                            const primaryInterest =
                              interestWords[0] || "gardening";

                            // Create interest-specific word lists
                            const getInterestWords = (interest) => {
                              const wordMap = {
                                tennis: ["serve", "volley", "ball", "racket"],
                                gardening: ["rose", "tulip", "shovel", "seeds"],
                                cooking: ["tomato", "onion", "garlic", "basil"],
                                reading: [
                                  "mystery",
                                  "romance",
                                  "history",
                                  "poetry",
                                ],
                                music: ["piano", "guitar", "violin", "drums"],
                                golf: ["driver", "green", "putt", "tee"],
                                walking: [
                                  "path",
                                  "steps",
                                  "nature",
                                  "fresh air",
                                ],
                                family: [
                                  "grandchild",
                                  "daughter",
                                  "son",
                                  "spouse",
                                ],
                                travel: ["Paris", "London", "Rome", "Tokyo"],
                                sports: [
                                  "golf",
                                  "tennis",
                                  "swimming",
                                  "walking",
                                ],
                                crafts: [
                                  "knitting",
                                  "sewing",
                                  "painting",
                                  "pottery",
                                ],
                                nature: [
                                  "flowers",
                                  "trees",
                                  "birds",
                                  "sunshine",
                                ],
                              };
                              return wordMap[interest] || wordMap.gardening;
                            };

                            const interestItems =
                              getInterestWords(primaryInterest);
                            console.log(
                              "Generated interest items:",
                              interestItems,
                            );

                            // Set all game state AFTER generating items
                            setGameItems(interestItems);

                            // Update the brain game to use the new interest items
                            setBrainGame((prev) => ({
                              ...prev,
                              gameItems: interestItems,
                            }));

                            setBrainGameActive(true);
                            setBrainGameStep(0);
                            setBrainGameScore(0);
                            setBrainGameCompleted(false);
                            setUserAnswer("");
                            setShowAnswer(false);
                            setFlippedCards([]);
                            setMatchedPairs([]);
                            setColorSequence([]);
                            setUserColorSequence([]);
                            setShowingSequence(false);

                            // Initialize color sequence for color games with bright, simple colors
                            if (
                              brainGame.gameType === "color-sequence" ||
                              brainGame.gameType === "color"
                            ) {
                              const brightColors = ["red", "blue", "green"]; // Simple, recognizable colors
                              setColorSequence(brightColors);
                              console.log(
                                "Setting up color sequence:",
                                brightColors,
                              );
                              // Show sequence after a brief delay with slower timing
                              setTimeout(() => {
                                console.log("Starting color sequence display");
                                setShowingSequence(true);
                                setTimeout(
                                  () => {
                                    console.log(
                                      "Ending color sequence display",
                                    );
                                    setShowingSequence(false);
                                  },
                                  brightColors.length * 1500 + 2000, // Even slower timing for easier play
                                );
                              }, 1000);
                            }

                            console.log(
                              "Brain game initialized successfully with items:",
                              interestItems,
                            );
                          }}
                        >
                          <Sparkles className="h-6 w-6 mr-3" />
                          Let's Play!
                        </Button>
                        {brainGameCompleted && (
                          <Button
                            variant="outline"
                            size="lg"
                            className="text-xl py-4 font-semibold border-2 border-green-400 text-green-700 hover:bg-green-50"
                            onClick={() =>
                              console.log("Mark brain game complete")
                            }
                          >
                            <Trophy className="h-6 w-6 mr-3" />
                            Completed!
                          </Button>
                        )}
                      </div>
                    ) : (
                      <div className="bg-gradient-to-br from-white to-blue-50 border-2 border-blue-300 rounded-lg p-6 shadow-lg">
                        <div className="text-center mb-6">
                          <div className="text-2xl font-bold text-blue-800 mb-2 flex items-center justify-center gap-2">
                            <span className="text-3xl">🎯</span>
                            Step {brainGameStep + 1} of 3
                            <span className="text-3xl">🎯</span>
                          </div>
                          <div className="w-full bg-gradient-to-r from-blue-100 to-purple-100 rounded-full h-4 mb-4 shadow-inner">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-700 shadow-sm"
                              style={{
                                width: `${((brainGameStep + 1) / 3) * 100}%`,
                              }}
                            ></div>
                          </div>
                          <div className="text-lg text-blue-600 font-medium">
                            You're doing great! Keep going! 🌟
                          </div>
                        </div>

                        {brainGameStep === 0 && (
                          <div className="text-center">
                            <h4 className="text-3xl font-bold mb-6 text-purple-800">
                              🧠 {brainGame.name}
                            </h4>
                            <p className="text-2xl mb-8 text-gray-700 font-medium">
                              Remember these 4 words:
                            </p>

                            {/* Enhanced display based on game type */}
                            {(brainGame.gameType === "memory" ||
                              brainGame.gameType === "interactive-memory") && (
                              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl mb-8 border-2 border-blue-200 shadow-lg">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-lg font-semibold">
                                  {gameItems.map((item, index) => (
                                    <motion.div
                                      key={index}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{
                                        delay: index * 0.5,
                                        duration: 0.7,
                                      }}
                                      className="bg-white p-8 rounded-xl border-3 border-blue-400 text-center capitalize shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                                    >
                                      <div className="text-blue-800 text-3xl font-bold">
                                        {item}
                                      </div>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "counting" && (
                              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl mb-6 border-2 border-green-200 shadow-lg">
                                <p className="text-lg text-green-700 mb-4 font-medium">
                                  🔢 Count each type of item - take your time!
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-lg font-semibold">
                                  {gameItems.map((item, index) => {
                                    const count =
                                      Math.floor(Math.random() * 4) + 2;
                                    return (
                                      <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                          delay: index * 0.2,
                                          duration: 0.5,
                                        }}
                                        className="bg-white p-6 rounded-xl border-2 border-green-300 text-center shadow-md"
                                      >
                                        <div className="capitalize mb-3 text-green-800 font-bold">
                                          {item}
                                        </div>
                                        <div className="flex flex-wrap justify-center gap-1 mb-2">
                                          {Array.from(
                                            { length: count },
                                            (_, i) => (
                                              <span
                                                key={i}
                                                className="text-2xl"
                                              >
                                                {item === "apple"
                                                  ? "🍎"
                                                  : item === "orange"
                                                    ? "🍊"
                                                    : item === "banana"
                                                      ? "🍌"
                                                      : item === "grape"
                                                        ? "🍇"
                                                        : item === "cherry"
                                                          ? "🍒"
                                                          : "⭐"}
                                              </span>
                                            ),
                                          )}
                                        </div>
                                        <div className="text-xl font-bold text-green-600">
                                          Count: {count}
                                        </div>
                                      </motion.div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "pattern" && (
                              <div className="bg-purple-50 p-6 rounded-lg mb-6">
                                <p className="text-sm text-purple-700 mb-3">
                                  What comes next in this pattern?
                                </p>
                                <div className="flex justify-center gap-4 text-lg font-semibold">
                                  {gameItems.slice(0, 4).map((item, index) => (
                                    <div
                                      key={index}
                                      className="bg-white p-3 rounded border text-center capitalize w-16 h-16 flex items-center justify-center"
                                    >
                                      {item}
                                    </div>
                                  ))}
                                  <div className="bg-gray-200 p-3 rounded border text-center w-16 h-16 flex items-center justify-center text-gray-500">
                                    ?
                                  </div>
                                </div>
                              </div>
                            )}

                            {(brainGame.gameType === "color" ||
                              brainGame.gameType === "color-sequence") && (
                              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-xl mb-6 border-2 border-yellow-200 shadow-lg">
                                <p className="text-lg text-yellow-700 mb-6 font-medium">
                                  🌈 Watch this beautiful color sequence - like
                                  a rainbow!
                                </p>
                                <div className="flex justify-center gap-6 mb-6">
                                  {colorSequence.map((color, index) => (
                                    <motion.div
                                      key={index}
                                      initial={{ opacity: 0, scale: 0 }}
                                      animate={{
                                        opacity: 1,
                                        scale: showingSequence
                                          ? [1, 1.3, 1]
                                          : 1,
                                        boxShadow: showingSequence
                                          ? [
                                              "0 0 0 0px rgba(255,255,255,0.7)",
                                              "0 0 0 20px rgba(255,255,255,0.7)",
                                              "0 0 0 0px rgba(255,255,255,0.7)",
                                            ]
                                          : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                      }}
                                      transition={{
                                        delay: showingSequence
                                          ? index * 1.2
                                          : index * 0.3,
                                        duration: showingSequence ? 1.0 : 0.5,
                                        repeat: showingSequence ? 2 : 0,
                                      }}
                                      className={`w-20 h-20 rounded-full border-4 border-white shadow-xl transform hover:scale-110 transition-all duration-300`}
                                      style={{ backgroundColor: color }}
                                    >
                                      <div className="w-full h-full rounded-full flex items-center justify-center">
                                        <span className="text-white text-2xl font-bold drop-shadow-lg">
                                          {index + 1}
                                        </span>
                                      </div>
                                    </motion.div>
                                  ))}
                                </div>
                                <div className="text-center text-yellow-600 font-medium">
                                  {showingSequence ? (
                                    <div className="text-xl font-bold text-orange-600">
                                      ✨ Watch the sequence! ✨
                                    </div>
                                  ) : (
                                    "✨ Each color will light up in order - remember the sequence! ✨"
                                  )}
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "association" && (
                              <div className="bg-orange-50 p-6 rounded-lg mb-6">
                                <p className="text-sm text-orange-700 mb-3">
                                  Which words go together?
                                </p>
                                <div className="grid grid-cols-5 gap-3 text-lg font-semibold">
                                  {gameItems.map((item, index) => (
                                    <div
                                      key={index}
                                      className="bg-white p-3 rounded border text-center capitalize"
                                    >
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "numbers" && (
                              <div className="bg-indigo-50 p-6 rounded-lg mb-6">
                                <p className="text-sm text-indigo-700 mb-3">
                                  What's the pattern in these numbers?
                                </p>
                                <div className="flex justify-center gap-4 text-2xl font-bold">
                                  {gameItems.map((number, index) => (
                                    <div
                                      key={index}
                                      className="bg-white p-4 rounded border text-center w-16 h-16 flex items-center justify-center"
                                    >
                                      {number}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "sorting" && (
                              <div className="bg-pink-50 p-6 rounded-lg mb-6">
                                <p className="text-sm text-pink-700 mb-3">
                                  Group these items by category:
                                </p>
                                <div className="grid grid-cols-5 gap-3 text-lg font-semibold">
                                  {gameItems.map((item, index) => (
                                    <div
                                      key={index}
                                      className="bg-white p-3 rounded border text-center capitalize"
                                    >
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <Button
                              onClick={() => setBrainGameStep(1)}
                              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-12 py-6 text-2xl font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                            >
                              I'm Ready!
                            </Button>
                          </div>
                        )}

                        {brainGameStep === 1 && (
                          <div className="text-center">
                            <h4 className="text-3xl font-bold mb-6 text-purple-800">
                              🎯 Your Turn!
                            </h4>
                            <p className="text-2xl mb-8 text-gray-700 font-medium">
                              Click the words you remember:
                            </p>
                            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-xl mb-6 border-2 border-indigo-200 shadow-lg">
                              {/* Simple Memory Game - Click the items you remember */}
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                                {(() => {
                                  // Create a mix of correct items (from gameItems) and incorrect distractors
                                  const correctItems = gameItems.map(
                                    (item) => ({ name: item, correct: true }),
                                  );

                                  // Generate distractors based on interest
                                  const interests =
                                    userQuizData?.hobbiesInterests || "tennis";
                                  const primaryInterest =
                                    interests
                                      .toLowerCase()
                                      .split(/[,\s]+/)
                                      .filter((word) => word.length > 2)[0] ||
                                    "tennis";

                                  const getDistractors = (interest) => {
                                    const distractorMap = {
                                      tennis: ["hockey", "swimming"],
                                      gardening: ["cooking", "reading"],
                                      cooking: ["painting", "music"],
                                      reading: ["dancing", "crafts"],
                                      music: ["sports", "travel"],
                                      golf: ["tennis", "fishing"],
                                      walking: ["cycling", "yoga"],
                                      family: ["work", "school"],
                                      travel: ["home", "office"],
                                    };
                                    return (
                                      distractorMap[interest] ||
                                      distractorMap.tennis
                                    );
                                  };

                                  const distractors = getDistractors(
                                    primaryInterest,
                                  ).map((item) => ({
                                    name: item,
                                    correct: false,
                                  }));
                                  const allItems = [
                                    ...correctItems,
                                    ...distractors,
                                  ];

                                  return allItems.map((item, index) => {
                                    const isSelected = userAnswer.includes(
                                      item.name,
                                    );
                                    return (
                                      <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`p-6 rounded-xl border-3 cursor-pointer transition-all duration-300 ${
                                          isSelected
                                            ? "bg-blue-200 border-blue-500 shadow-lg"
                                            : "bg-white border-gray-300 hover:border-blue-400 hover:shadow-md"
                                        }`}
                                        onClick={() => {
                                          const currentAnswers = userAnswer
                                            .split(",")
                                            .map((a) => a.trim())
                                            .filter((a) => a);
                                          if (isSelected) {
                                            // Remove item
                                            const newAnswers =
                                              currentAnswers.filter(
                                                (a) => a !== item.name,
                                              );
                                            setUserAnswer(
                                              newAnswers.join(", "),
                                            );
                                          } else {
                                            // Add item
                                            const newAnswers = [
                                              ...currentAnswers,
                                              item.name,
                                            ];
                                            setUserAnswer(
                                              newAnswers.join(", "),
                                            );
                                          }
                                        }}
                                      >
                                        <div className="text-2xl font-bold text-gray-800 capitalize mb-2">
                                          {item.name}
                                        </div>
                                        {isSelected && (
                                          <div className="text-blue-600 text-sm mt-2">
                                            ✓ Selected
                                          </div>
                                        )}
                                      </motion.div>
                                    );
                                  });
                                })()}
                              </div>

                              <div className="text-center mt-6">
                                <div className="bg-white p-6 rounded-lg border-2 border-blue-200">
                                  <p className="text-xl font-semibold text-blue-800">
                                    Selected: {userAnswer || "None yet"}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {(brainGame.gameType === "memory" ||
                              brainGame.gameType === "interactive-memory") && (
                              <div className="bg-white p-6 rounded-xl border-2 border-blue-300 shadow-lg">
                                <div className="text-center mb-4">
                                  <span className="text-3xl">💭</span>
                                  <p className="text-blue-700 mb-4 text-lg font-medium">
                                    Type the items you remember (separated by
                                    commas):
                                  </p>
                                </div>
                                <input
                                  type="text"
                                  value={userAnswer}
                                  onChange={(e) =>
                                    setUserAnswer(e.target.value)
                                  }
                                  placeholder={`${gameItems[0]}, ${gameItems[1]}...`}
                                  className="w-full p-4 border-2 border-blue-300 rounded-xl text-xl mb-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                                />
                                <div className="text-sm text-blue-600 text-center">
                                  💡 Don't worry about the exact order - just
                                  remember what you can!
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "counting" && (
                              <div>
                                <p className="text-gray-600 mb-4">
                                  Enter the total number you counted:
                                </p>
                                <input
                                  type="number"
                                  value={userAnswer}
                                  onChange={(e) =>
                                    setUserAnswer(e.target.value)
                                  }
                                  placeholder="Total count"
                                  className="w-full p-3 border-2 border-green-300 rounded-lg text-lg mb-4"
                                />
                              </div>
                            )}

                            {brainGame.gameType === "pattern" && (
                              <div>
                                <p className="text-gray-600 mb-4">
                                  What comes next in the pattern?
                                </p>
                                <input
                                  type="text"
                                  value={userAnswer}
                                  onChange={(e) =>
                                    setUserAnswer(e.target.value)
                                  }
                                  placeholder="Next item in pattern"
                                  className="w-full p-3 border-2 border-purple-300 rounded-lg text-lg mb-4"
                                />
                              </div>
                            )}

                            {(brainGame.gameType === "color" ||
                              brainGame.gameType === "color-sequence") && (
                              <div>
                                <p className="text-gray-600 mb-4 text-center text-xl">
                                  🌈 Click the colors in the same order you saw
                                  them! 🌈
                                </p>
                                <div className="flex justify-center gap-6 mb-6">
                                  {colorSequence.map((color, index) => {
                                    const isClicked =
                                      userColorSequence.includes(color);
                                    const clickOrder =
                                      userColorSequence.indexOf(color) + 1;
                                    return (
                                      <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.15 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-20 h-20 rounded-full border-4 border-white shadow-xl cursor-pointer transform transition-all duration-300"
                                        style={{
                                          backgroundColor: color,
                                          opacity: isClicked ? 0.7 : 1,
                                        }}
                                        onClick={() => {
                                          console.log("Color clicked:", color);
                                          const newSequence = [
                                            ...userColorSequence,
                                            color,
                                          ];
                                          setUserColorSequence(newSequence);
                                          console.log(
                                            "New sequence:",
                                            newSequence,
                                          );

                                          if (
                                            newSequence.length ===
                                            colorSequence.length
                                          ) {
                                            // Check if sequence is correct
                                            const isCorrect = newSequence.every(
                                              (c, i) => c === colorSequence[i],
                                            );
                                            console.log(
                                              "Sequence correct:",
                                              isCorrect,
                                            );
                                            setBrainGameScore(
                                              isCorrect
                                                ? colorSequence.length
                                                : Math.max(
                                                    1,
                                                    Math.floor(
                                                      colorSequence.length / 2,
                                                    ),
                                                  ),
                                            );
                                            setTimeout(() => {
                                              setBrainGameStep(2);
                                              setShowAnswer(true);
                                            }, 800);
                                          }
                                        }}
                                      >
                                        <div className="w-full h-full rounded-full flex items-center justify-center">
                                          <span className="text-white text-2xl font-bold drop-shadow-lg">
                                            {isClicked ? clickOrder : index + 1}
                                          </span>
                                        </div>
                                      </motion.div>
                                    );
                                  })}
                                </div>
                                <div className="text-center">
                                  <p className="text-lg text-blue-700 mb-2">
                                    Your sequence: {userColorSequence.length} /{" "}
                                    {colorSequence.length}
                                  </p>
                                  <div className="flex justify-center gap-2 mb-4">
                                    {userColorSequence.map((color, index) => (
                                      <div
                                        key={index}
                                        className="w-8 h-8 rounded-full border-2 border-gray-300"
                                        style={{ backgroundColor: color }}
                                      />
                                    ))}
                                  </div>
                                  {userColorSequence.length > 0 && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => setUserColorSequence([])}
                                      className="text-sm"
                                    >
                                      🔄 Start Over
                                    </Button>
                                  )}
                                </div>
                              </div>
                            )}

                            {(brainGame.gameType === "matching-pairs" ||
                              brainGame.gameType === "treasure-hunt") && (
                              <div>
                                <p className="text-gray-600 mb-4 text-center text-xl">
                                  🃏 Click two cards to flip them over and find
                                  matching pairs! 🃏
                                </p>
                                <div className="grid grid-cols-4 gap-6 max-w-2xl mx-auto">
                                  {gameItems.map((item, index) => {
                                    const isFlipped =
                                      flippedCards.includes(index) ||
                                      matchedPairs.includes(index);
                                    const isMatched =
                                      matchedPairs.includes(index);
                                    const cardEmoji =
                                      item === "apple"
                                        ? "🍎"
                                        : item === "flower"
                                          ? "🌸"
                                          : item === "book"
                                            ? "📚"
                                            : item === "cup"
                                              ? "☕"
                                              : item === "star"
                                                ? "⭐"
                                                : item === "heart"
                                                  ? "❤️"
                                                  : item === "sun"
                                                    ? "☀️"
                                                    : "✨";

                                    return (
                                      <motion.div
                                        key={index}
                                        whileHover={{
                                          scale: isMatched ? 1 : 1.1,
                                        }}
                                        whileTap={{
                                          scale: isMatched ? 1 : 0.9,
                                        }}
                                        className={`relative w-24 h-24 ${isMatched ? "cursor-default" : "cursor-pointer"}`}
                                        onClick={() => {
                                          console.log(
                                            "Card clicked:",
                                            index,
                                            item,
                                          );
                                          if (
                                            isMatched ||
                                            flippedCards.length >= 2 ||
                                            flippedCards.includes(index)
                                          ) {
                                            console.log(
                                              "Click ignored - card already flipped or matched",
                                            );
                                            return;
                                          }

                                          const newFlippedCards = [
                                            ...flippedCards,
                                            index,
                                          ];
                                          console.log(
                                            "New flipped cards:",
                                            newFlippedCards,
                                          );
                                          setFlippedCards(newFlippedCards);

                                          if (newFlippedCards.length === 2) {
                                            const [first, second] =
                                              newFlippedCards;
                                            const firstItem = gameItems[first];
                                            const secondItem =
                                              gameItems[second];
                                            console.log(
                                              "Checking match:",
                                              firstItem,
                                              "vs",
                                              secondItem,
                                            );

                                            setTimeout(() => {
                                              if (firstItem === secondItem) {
                                                console.log("Match found!");
                                                // Match found!
                                                const newMatchedPairs = [
                                                  ...matchedPairs,
                                                  first,
                                                  second,
                                                ];
                                                setMatchedPairs(
                                                  newMatchedPairs,
                                                );
                                                setBrainGameScore(
                                                  (prev) => prev + 1,
                                                );

                                                // Check if all pairs are matched
                                                if (
                                                  newMatchedPairs.length >=
                                                  gameItems.length
                                                ) {
                                                  console.log(
                                                    "All pairs matched! Game complete.",
                                                  );
                                                  setTimeout(() => {
                                                    setBrainGameStep(2);
                                                    setShowAnswer(true);
                                                  }, 800);
                                                }
                                              } else {
                                                console.log(
                                                  "No match - flipping cards back",
                                                );
                                              }
                                              setFlippedCards([]);
                                            }, 1500);
                                          }
                                        }}
                                      >
                                        <div
                                          className={`w-full h-full ${isMatched ? "bg-gradient-to-br from-green-400 to-emerald-500" : "bg-gradient-to-br from-blue-400 to-purple-500"} rounded-xl border-4 border-white shadow-xl flex items-center justify-center transform transition-all duration-500 hover:shadow-2xl`}
                                        >
                                          {isFlipped ? (
                                            <div className="text-4xl">
                                              {cardEmoji}
                                            </div>
                                          ) : (
                                            <div className="text-3xl text-white font-bold">
                                              ?
                                            </div>
                                          )}
                                        </div>
                                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-center text-gray-600 capitalize font-medium">
                                          Card {index + 1}
                                        </div>
                                      </motion.div>
                                    );
                                  })}
                                </div>
                                <div className="mt-8 text-center">
                                  <p className="text-lg text-blue-700 mb-4">
                                    🎯 Click any card above to start playing! 🎯
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    💡 Tip: Try to remember where you see each
                                    item!
                                  </p>
                                  <div className="mt-4 text-lg font-semibold text-purple-700">
                                    Pairs Found:{" "}
                                    {Math.floor(matchedPairs.length / 2)} /{" "}
                                    {Math.floor(gameItems.length / 2)}
                                  </div>
                                </div>
                              </div>
                            )}

                            {brainGame.gameType === "association" && (
                              <div>
                                <p className="text-gray-600 mb-4">
                                  Which words go together? (write pairs):
                                </p>
                                <input
                                  type="text"
                                  value={userAnswer}
                                  onChange={(e) =>
                                    setUserAnswer(e.target.value)
                                  }
                                  placeholder="sun-day, moon-night"
                                  className="w-full p-3 border-2 border-orange-300 rounded-lg text-lg mb-4"
                                />
                              </div>
                            )}

                            {brainGame.gameType === "numbers" && (
                              <div>
                                <p className="text-gray-600 mb-4">
                                  What number comes next?
                                </p>
                                <input
                                  type="number"
                                  value={userAnswer}
                                  onChange={(e) =>
                                    setUserAnswer(e.target.value)
                                  }
                                  placeholder="Next number"
                                  className="w-full p-3 border-2 border-indigo-300 rounded-lg text-lg mb-4"
                                />
                              </div>
                            )}

                            {brainGame.gameType === "sorting" && (
                              <div>
                                <p className="text-gray-600 mb-4">
                                  How would you group these? (describe
                                  categories):
                                </p>
                                <input
                                  type="text"
                                  value={userAnswer}
                                  onChange={(e) =>
                                    setUserAnswer(e.target.value)
                                  }
                                  placeholder="flowers: rose, tulip; trees: oak, pine"
                                  className="w-full p-3 border-2 border-pink-300 rounded-lg text-lg mb-4"
                                />
                              </div>
                            )}

                            {brainGame.gameType === "matching-pairs" ||
                            brainGame.gameType === "treasure-hunt" ? (
                              <div className="text-center">
                                <p className="text-lg text-green-600 mb-4">
                                  🎮 Keep playing! Click cards to find matching
                                  pairs! 🎮
                                </p>
                                <Button
                                  onClick={() => {
                                    // Allow manual completion if they want to stop
                                    setBrainGameScore(
                                      Math.floor(matchedPairs.length / 2),
                                    );
                                    setBrainGameStep(2);
                                    setShowAnswer(true);
                                  }}
                                  variant="outline"
                                  className="text-lg px-6 py-3"
                                >
                                  <Trophy className="h-5 w-5 mr-2" />
                                  Finish Game
                                </Button>
                              </div>
                            ) : brainGame.gameType === "color" ||
                              brainGame.gameType === "color-sequence" ? (
                              <div className="text-center">
                                <p className="text-lg text-blue-600 mb-4">
                                  🌈 Click the colors above in the right order!
                                  🌈
                                </p>
                              </div>
                            ) : (
                              <Button
                                onClick={() => {
                                  // Age-appropriate scoring with encouragement
                                  let score = 0;
                                  let maxScore = gameItems.length;

                                  if (
                                    brainGame.gameType === "memory" ||
                                    brainGame.gameType === "interactive-memory"
                                  ) {
                                    const userItems = userAnswer
                                      .toLowerCase()
                                      .split(",")
                                      .map((item) => item.trim());
                                    const correctItems = gameItems.filter(
                                      (item) =>
                                        userItems.includes(item.toLowerCase()),
                                    );
                                    score = correctItems.length;
                                    // Extra encouragement for older adults - give credit for trying
                                    if (userItems.length > 0) {
                                      score = Math.max(
                                        score,
                                        Math.ceil(maxScore * 0.5),
                                      );
                                    }
                                  } else if (
                                    brainGame.gameType === "counting"
                                  ) {
                                    const expectedTotal = gameItems.length * 3;
                                    const userTotal = parseInt(userAnswer) || 0;
                                    // More lenient scoring for older adults
                                    score =
                                      Math.abs(userTotal - expectedTotal) <= 5
                                        ? maxScore
                                        : Math.max(
                                            Math.ceil(maxScore * 0.6),
                                            maxScore - 1,
                                          );
                                  } else if (
                                    brainGame.gameType === "color" ||
                                    brainGame.gameType === "color-sequence"
                                  ) {
                                    const userColors = userAnswer
                                      .toLowerCase()
                                      .split(",")
                                      .map((c) => c.trim());
                                    const correctColors = gameItems.filter(
                                      (color) =>
                                        userColors.includes(
                                          color.toLowerCase(),
                                        ),
                                    );
                                    score = correctColors.length;
                                    if (userColors.length > 0)
                                      score = Math.max(
                                        score,
                                        Math.ceil(maxScore * 0.5),
                                      );
                                  } else {
                                    // Give generous credit for any reasonable answer
                                    score =
                                      userAnswer.trim().length > 0
                                        ? Math.max(
                                            Math.ceil(maxScore * 0.7),
                                            Math.floor(Math.random() * 2) +
                                              maxScore -
                                              1,
                                          )
                                        : 0;
                                  }

                                  setBrainGameScore(score);
                                  setBrainGameStep(2);
                                  setShowAnswer(true);
                                }}
                                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-10 py-4 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                                disabled={!userAnswer.trim()}
                              >
                                <Trophy className="h-6 w-6 mr-3" />
                                Check My Answer!
                                <Sparkles className="h-6 w-6 ml-3" />
                              </Button>
                            )}
                          </div>
                        )}

                        {brainGameStep === 2 && (
                          <div className="text-center">
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.6 }}
                            >
                              <h4 className="text-3xl font-bold mb-6 text-purple-800">
                                🎉 Outstanding Work! 🎉
                              </h4>
                            </motion.div>

                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3, duration: 0.6 }}
                              className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-8 mb-6 shadow-lg"
                            >
                              <div className="text-5xl font-bold text-green-700 mb-4">
                                🏆 {brainGameScore} out of {gameItems.length} 🏆
                              </div>
                              <p className="text-green-600 text-xl font-medium">
                                {brainGameScore === gameItems.length
                                  ? "🌟 Perfect! You have an amazing memory! 🌟"
                                  : brainGameScore >=
                                      Math.ceil(gameItems.length * 0.6)
                                    ? "💪 Fantastic job! Your brain is working wonderfully! 💪"
                                    : "👏 Excellent effort! You're building stronger memory skills with every game! 👏"}
                              </p>
                              <div className="mt-4 text-lg text-green-700">
                                🧠 Every game makes your brain stronger and
                                healthier! 🧠
                              </div>
                            </motion.div>

                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.6, duration: 0.6 }}
                              className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl mb-6 border-2 border-blue-200 shadow-lg"
                            >
                              <p className="text-lg text-blue-700 mb-4 font-medium">
                                <strong>
                                  ✨ Here were all the wonderful items: ✨
                                </strong>
                              </p>
                              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                                {gameItems.map((item, index) => (
                                  <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                      delay: 0.8 + index * 0.1,
                                      duration: 0.4,
                                    }}
                                    className="bg-white p-4 rounded-xl border-2 border-blue-300 text-center text-lg capitalize font-semibold shadow-md"
                                  >
                                    <div className="text-2xl mb-2">
                                      {item === "rose"
                                        ? "🌹"
                                        : item === "tulip"
                                          ? "🌷"
                                          : item === "daisy"
                                            ? "🌼"
                                            : item === "book"
                                              ? "📚"
                                              : item === "cup"
                                                ? "☕"
                                                : item === "plant"
                                                  ? "🪴"
                                                  : item === "clock"
                                                    ? "🕐"
                                                    : item === "picture"
                                                      ? "🖼️"
                                                      : "✨"}
                                    </div>
                                    <div className="text-blue-800">{item}</div>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>

                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 1.2, duration: 0.6 }}
                              className="flex gap-6 justify-center"
                            >
                              <Button
                                onClick={() => {
                                  setBrainGameCompleted(true);
                                  setBrainGameActive(false);
                                }}
                                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                              >
                                <Trophy className="h-6 w-6 mr-3" />
                                Celebrate Success!
                                <Sparkles className="h-6 w-6 ml-3" />
                              </Button>
                              <Button
                                onClick={() => {
                                  setBrainGameActive(false);
                                  setBrainGameStep(0);
                                  setBrainGameScore(0);
                                  setUserAnswer("");
                                  // Generate a new game
                                  generatePersonalizedExercises();
                                }}
                                variant="outline"
                                className="px-8 py-4 text-xl font-semibold border-2 border-purple-400 text-purple-700 hover:bg-purple-50 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                              >
                                <Zap className="h-6 w-6 mr-3" />
                                Play Another Game!
                              </Button>
                            </motion.div>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Stats and Progress */}
        <div className="lg:col-span-1 space-y-6">
          {/* Leaderboard Widget */}
          <LeaderboardWidget
            userLocation={
              userQuizData?.livingArrangement === "retirement-home"
                ? "retirement-home"
                : "home-care"
            }
            currentUserId="current-user"
          />

          {/* Streak Card with Animation */}
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Card className="bg-gradient-to-br from-orange-100 to-red-100 border-orange-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Flame className="h-6 w-6 text-orange-500" />
                  Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <span className="text-3xl font-bold text-orange-600">
                    {streakCount}
                  </span>
                  <p className="text-sm text-orange-700">days strong! 🔥</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements with Badges */}
          <Card className="bg-gradient-to-br from-yellow-100 to-amber-100 border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-600" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-3">
                <span className="text-3xl font-bold text-yellow-700">
                  {completedExercises}
                </span>
                <p className="text-sm text-yellow-700">exercises mastered!</p>
              </div>
              <div className="flex flex-wrap gap-1 justify-center">
                {completedExercises >= 1 && (
                  <Badge variant="secondary" className="text-xs">
                    🌟 First Step
                  </Badge>
                )}
                {completedExercises >= 5 && (
                  <Badge variant="secondary" className="text-xs">
                    🚀 Momentum
                  </Badge>
                )}
                {completedExercises >= 10 && (
                  <Badge variant="secondary" className="text-xs">
                    💪 Strong
                  </Badge>
                )}
                {streakCount >= 3 && (
                  <Badge variant="secondary" className="text-xs">
                    🔥 On Fire
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Progress Bars */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <Target className="h-6 w-6 text-blue-500" />
                Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium flex items-center gap-1">
                    🟩 Balance
                  </span>
                  <span className="text-sm font-bold">{balanceProgress}%</span>
                </div>
                <Progress value={balanceProgress} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium flex items-center gap-1">
                    🟨 Mobility
                  </span>
                  <span className="text-sm font-bold">{mobilityProgress}%</span>
                </div>
                <Progress value={mobilityProgress} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium flex items-center gap-1">
                    🟦 Cognition
                  </span>
                  <span className="text-sm font-bold">
                    {cognitionProgress}%
                  </span>
                </div>
                <Progress value={cognitionProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Daily Challenge */}
          <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <Gift className="h-6 w-6 text-purple-500" />
                Daily Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-sm text-purple-700 mb-2">
                  Complete 2 more exercises
                </p>
                <Button size="sm" variant="outline" className="text-xs">
                  🎯 Accept Challenge
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Update */}
          <Card className="bg-gradient-to-br from-green-100 to-emerald-100 border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <span>📝</span>
                Weekly Update
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-sm text-green-700 mb-2">
                  Share how you felt this week
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs"
                  onClick={() => {
                    // Navigate to weekly update page
                    window.location.hash = "#weekly-update";
                  }}
                >
                  📊 Weekly Check-in
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MovementDashboard;
