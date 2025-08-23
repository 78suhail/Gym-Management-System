import React, { useState } from "react";
import {
  FaCalendarAlt,
  FaDumbbell,
  FaHeart,
  FaBolt,
  FaUsers,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaFilter,
} from "react-icons/fa";
import ImageSwiper from "../ImageSwiper/ImageSwiper";

const Schedule = () => {
  const slides = [
    {
      image: "/incognito-man-building-biceps-with-barbell.jpg",
      text: "Schedule",
    },
    {
      image: "/incognito-man-building-biceps-with-barbell.jpg",
      text: "Schedule",
    },
    {
      image: "/incognito-man-building-biceps-with-barbell.jpg",
      text: "Schedule",
    },
  ];
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const categories = ["All", "Strength", "Cardio", "Yoga", "HIIT", "Dance"];

  const scheduleData = {
    Monday: [
      {
        time: "6:00 AM",
        class: "Morning Yoga",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "60 min",
        category: "Yoga",
        spots: 12,
        maxSpots: 15,
        level: "Beginner",
      },
      {
        time: "7:30 AM",
        class: "HIIT Bootcamp",
        instructor: "Mike Johnson",
        room: "Gym Floor",
        duration: "45 min",
        category: "HIIT",
        spots: 8,
        maxSpots: 10,
        level: "Advanced",
      },
      {
        time: "9:00 AM",
        class: "Strength Training",
        instructor: "Alex Rivera",
        room: "Weight Room",
        duration: "90 min",
        category: "Strength",
        spots: 6,
        maxSpots: 8,
        level: "Intermediate",
      },
      {
        time: "12:00 PM",
        class: "Lunch Cardio",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "30 min",
        category: "Cardio",
        spots: 15,
        maxSpots: 20,
        level: "All Levels",
      },
      {
        time: "6:00 PM",
        class: "Zumba Dance",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "60 min",
        category: "Dance",
        spots: 18,
        maxSpots: 25,
        level: "All Levels",
      },
      {
        time: "7:30 PM",
        class: "Evening Strength",
        instructor: "David Kim",
        room: "Weight Room",
        duration: "75 min",
        category: "Strength",
        spots: 4,
        maxSpots: 8,
        level: "Advanced",
      },
    ],
    Tuesday: [
      {
        time: "6:30 AM",
        class: "Power Yoga",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "75 min",
        category: "Yoga",
        spots: 10,
        maxSpots: 15,
        level: "Intermediate",
      },
      {
        time: "8:00 AM",
        class: "Cardio Blast",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "45 min",
        category: "Cardio",
        spots: 12,
        maxSpots: 20,
        level: "All Levels",
      },
      {
        time: "10:00 AM",
        class: "Functional Training",
        instructor: "Mike Johnson",
        room: "Gym Floor",
        duration: "60 min",
        category: "Strength",
        spots: 7,
        maxSpots: 10,
        level: "Intermediate",
      },
      {
        time: "5:30 PM",
        class: "Dance Fitness",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "60 min",
        category: "Dance",
        spots: 20,
        maxSpots: 25,
        level: "Beginner",
      },
      {
        time: "7:00 PM",
        class: "HIIT Circuit",
        instructor: "Alex Rivera",
        room: "Gym Floor",
        duration: "45 min",
        category: "HIIT",
        spots: 5,
        maxSpots: 12,
        level: "Advanced",
      },
    ],
    Wednesday: [
      {
        time: "6:00 AM",
        class: "Morning Flow",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "60 min",
        category: "Yoga",
        spots: 8,
        maxSpots: 15,
        level: "All Levels",
      },
      {
        time: "7:30 AM",
        class: "Strength & Power",
        instructor: "David Kim",
        room: "Weight Room",
        duration: "90 min",
        category: "Strength",
        spots: 3,
        maxSpots: 8,
        level: "Advanced",
      },
      {
        time: "12:15 PM",
        class: "Express Cardio",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "30 min",
        category: "Cardio",
        spots: 16,
        maxSpots: 20,
        level: "All Levels",
      },
      {
        time: "6:30 PM",
        class: "Latin Dance",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "60 min",
        category: "Dance",
        spots: 22,
        maxSpots: 25,
        level: "Intermediate",
      },
      {
        time: "8:00 PM",
        class: "HIIT Tabata",
        instructor: "Mike Johnson",
        room: "Gym Floor",
        duration: "30 min",
        category: "HIIT",
        spots: 9,
        maxSpots: 12,
        level: "All Levels",
      },
    ],
    Thursday: [
      {
        time: "6:30 AM",
        class: "Vinyasa Yoga",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "75 min",
        category: "Yoga",
        spots: 11,
        maxSpots: 15,
        level: "Intermediate",
      },
      {
        time: "8:30 AM",
        class: "Functional Strength",
        instructor: "Alex Rivera",
        room: "Weight Room",
        duration: "60 min",
        category: "Strength",
        spots: 5,
        maxSpots: 10,
        level: "Beginner",
      },
      {
        time: "11:00 AM",
        class: "Cardio Mix",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "45 min",
        category: "Cardio",
        spots: 14,
        maxSpots: 20,
        level: "Intermediate",
      },
      {
        time: "5:00 PM",
        class: "Hip Hop Dance",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "60 min",
        category: "Dance",
        spots: 19,
        maxSpots: 25,
        level: "All Levels",
      },
      {
        time: "7:00 PM",
        class: "HIIT Challenge",
        instructor: "Mike Johnson",
        room: "Gym Floor",
        duration: "50 min",
        category: "HIIT",
        spots: 6,
        maxSpots: 12,
        level: "Advanced",
      },
    ],
    Friday: [
      {
        time: "6:00 AM",
        class: "Gentle Yoga",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "60 min",
        category: "Yoga",
        spots: 13,
        maxSpots: 15,
        level: "Beginner",
      },
      {
        time: "7:30 AM",
        class: "Friday Strength",
        instructor: "David Kim",
        room: "Weight Room",
        duration: "75 min",
        category: "Strength",
        spots: 7,
        maxSpots: 8,
        level: "Intermediate",
      },
      {
        time: "12:30 PM",
        class: "Lunch Burn",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "30 min",
        category: "Cardio",
        spots: 17,
        maxSpots: 20,
        level: "All Levels",
      },
      {
        time: "6:00 PM",
        class: "Friday Night Dance",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "90 min",
        category: "Dance",
        spots: 23,
        maxSpots: 25,
        level: "All Levels",
      },
      {
        time: "7:30 PM",
        class: "HIIT Party",
        instructor: "Alex Rivera",
        room: "Gym Floor",
        duration: "45 min",
        category: "HIIT",
        spots: 10,
        maxSpots: 15,
        level: "Intermediate",
      },
    ],
    Saturday: [
      {
        time: "8:00 AM",
        class: "Weekend Warrior Yoga",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "90 min",
        category: "Yoga",
        spots: 9,
        maxSpots: 15,
        level: "All Levels",
      },
      {
        time: "10:00 AM",
        class: "Saturday Strength",
        instructor: "Mike Johnson",
        room: "Weight Room",
        duration: "60 min",
        category: "Strength",
        spots: 6,
        maxSpots: 10,
        level: "Beginner",
      },
      {
        time: "11:30 AM",
        class: "Cardio Dance",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "60 min",
        category: "Dance",
        spots: 21,
        maxSpots: 25,
        level: "Intermediate",
      },
      {
        time: "2:00 PM",
        class: "Weekend HIIT",
        instructor: "Alex Rivera",
        room: "Gym Floor",
        duration: "45 min",
        category: "HIIT",
        spots: 8,
        maxSpots: 12,
        level: "All Levels",
      },
      {
        time: "4:00 PM",
        class: "Cardio Blast",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "45 min",
        category: "Cardio",
        spots: 11,
        maxSpots: 20,
        level: "Intermediate",
      },
    ],
    Sunday: [
      {
        time: "9:00 AM",
        class: "Sunday Slow Flow",
        instructor: "Sarah Chen",
        room: "Studio A",
        duration: "75 min",
        category: "Yoga",
        spots: 12,
        maxSpots: 15,
        level: "Beginner",
      },
      {
        time: "11:00 AM",
        class: "Family Fitness",
        instructor: "Mike Johnson",
        room: "Gym Floor",
        duration: "45 min",
        category: "Strength",
        spots: 8,
        maxSpots: 15,
        level: "All Levels",
      },
      {
        time: "1:00 PM",
        class: "Sunday Funday Dance",
        instructor: "Maria Garcia",
        room: "Studio B",
        duration: "60 min",
        category: "Dance",
        spots: 16,
        maxSpots: 25,
        level: "All Levels",
      },
      {
        time: "3:00 PM",
        class: "Gentle Cardio",
        instructor: "Emma Wilson",
        room: "Cardio Zone",
        duration: "30 min",
        category: "Cardio",
        spots: 18,
        maxSpots: 20,
        level: "Beginner",
      },
      {
        time: "5:00 PM",
        class: "Sunday HIIT",
        instructor: "David Kim",
        room: "Gym Floor",
        duration: "40 min",
        category: "HIIT",
        spots: 7,
        maxSpots: 12,
        level: "Intermediate",
      },
    ],
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Strength":
        return <FaDumbbell className="w-6 h-6" />;
      case "Cardio":
        return <FaHeart className="w-6 h-6" />;
      case "Yoga":
        return <FaStar className="w-6 h-6"/>;
      case "HIIT":
        return <FaBolt className="w-6 h-6" />;
      case "Dance":
        return <FaUsers className="w-6 h-6" />;
      default:
        return <FaCalendarAlt className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Strength":
        return "bg-red-100 text-red-800 border-red-200";
      case "Cardio":
        return "bg-pink-100 text-pink-800 border-pink-200";
      case "Yoga":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "HIIT":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Dance":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-700";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-700";
      case "Advanced":
        return "bg-red-100 text-red-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  const getAvailabilityColor = (spots, maxSpots) => {
    const percentage = (spots / maxSpots) * 100;
    if (percentage >= 90) return "text-red-600";
    if (percentage >= 70) return "text-yellow-600";
    return "text-green-600";
  };

  const filteredClasses =
    scheduleData[selectedDay]?.filter(
      (classItem) =>
        selectedCategory === "All" || classItem.category === selectedCategory
    ) || [];

  const currentDayIndex = daysOfWeek.indexOf(selectedDay);

  const goToPreviousDay = () => {
    const prevIndex =
      currentDayIndex === 0 ? daysOfWeek.length - 1 : currentDayIndex - 1;
    setSelectedDay(daysOfWeek[prevIndex]);
  };

  const goToNextDay = () => {
    const nextIndex =
      currentDayIndex === daysOfWeek.length - 1 ? 0 : currentDayIndex + 1;
    setSelectedDay(daysOfWeek[nextIndex]);
  };

  return (
    <>
      <div>
        <ImageSwiper slides={slides} />
      </div>
      <div className="min-h-screen  p-4 py-12 mt-1">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
              <FaDumbbell className="w-10 h-10 text-cyan-500" />
             Gym Schedule
            </h1>
            <p className="text-gray-600 text-lg">
              Find your perfect workout time
            </p>
          </div>

          {/* Day Navigation */}
          <div className="bg-white rounded-xl border-2 shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={goToPreviousDay}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FaChevronLeft className="w-6 h-6 text-gray-600" />
              </button>

              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FaCalendarAlt className="w-6 h-6 text-cyan-600" />
                {selectedDay}
              </h2>

              <button
                onClick={goToNextDay}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FaChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Day Selector */}
            <div className="flex flex-wrap justify-center gap-2 ">
              {daysOfWeek.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    selectedDay === day
                      ? "bg-cyan-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="bg-white border-2 rounded-xl shadow-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <FaFilter className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Filter by Category
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    selectedCategory === category
                      ? "bg-cyan-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {getCategoryIcon(category)}
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Classes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredClasses.map((classItem, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border-2 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="p-4 flex flex-col justify-between h-full">
                  {/* Category Icon */}
                  <div className="flex justify-center mb-2">
                    <span
                      className={`p-2 rounded-full text-sm flex items-center justify-center ${getCategoryColor(
                        classItem.category
                      )}`}
                    >
                      {getCategoryIcon(classItem.category)}
                    </span>
                  </div>

                  {/* Class Name */}
                  <h3 className="text-sm md:text-base font-semibold text-gray-800 mb-1 text-center leading-snug">
                    {classItem.class}
                  </h3>

                  {/* Time */}
                  <div className="text-sm text-gray-600 font-medium mb-1 text-center">
                    {classItem.time}
                  </div>

                  {/* Instructor */}
                  <div className="text-xs md:text-sm text-gray-500 mb-2 text-center">
                    {classItem.instructor.split(" ")[0]}
                  </div>

                  {/* Level & Availability */}
                  <div className="flex justify-between items-center mb-3 px-2">
                    <span
                      className={`px-2 py-0.5 rounded-lg text-xs font-medium ${getLevelColor(
                        classItem.level
                      )}`}
                    >
                      {classItem.level.charAt(0)}
                    </span>
                    <span
                      className={`text-xs font-semibold ${getAvailabilityColor(
                        classItem.spots,
                        classItem.maxSpots
                      )}`}
                    >
                      {classItem.maxSpots - classItem.spots} left
                    </span>
                  </div>

                  {/* Mini Book Button */}
                  <button
                    className={`w-full py-2 rounded-xl text-sm font-medium transition-all ${
                      classItem.spots >= classItem.maxSpots
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-cyan-600 text-white hover:bg-cyan-700"
                    }`}
                  >
                    {classItem.spots >= classItem.maxSpots ? "✕" : "Book"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredClasses.length === 0 && (
            <div className="text-center py-12">
              <FaCalendarAlt className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No classes found
              </h3>
              <p className="text-gray-500">
                Try selecting a different day or category filter.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Schedule;
