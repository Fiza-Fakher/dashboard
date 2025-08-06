import React from "react";
import {
  User,
  MessageSquareText,
  Play,
  NotebookText,
  Clock,
  LineChart,
} from "lucide-react";
import DountChart from "./DountChart";

function RightSidebar() {
  const cardsData = [
    { title: "Total Sales", value: "$10800", des: "$50 New Sales" },
    { title: "Total Courses", value: "$3759", des: "$40 New Sales" },
    { title: "Total Students", value: "$129786", des: "$90 New Sales" },
    { title: "Total Instructors", value: "$22786", des: "$290 New Sales" },
  ];

  const names = [
    "Floyd Miles",
    "Cameron Williamson",
    "Brooklyn Simmons",
    "Wade Warren",
    "Bessies Copper",
  ];

  const courseDetail = [
    {
      title: "Complete Python Bootcamp From Zero to Hero in Python",
      des: "Complete Python Bootcamp From Zero to Hero in Python",
    },
    {
      title: "The Ultimate Drawing Course Beginner to Advanced",
      des: "The Ultimate Drawing Course Beginner to Advanced",
    },
    {
      title: "Instagram Marketing 2021:Complete Guide To Instagram Growth",
      des: "Instagram Marketing 2021:Complete Guide To Instagram Growth",
    },
  ];

  const notifications = [
    "Your Resume updated!",
    "You changed password",
    "Your account has been created successfully",
    "You applied for a job Front-end Developer",
    "Your course uploaded successfully",
  ];

  return (
    <main>
      <section className="mt-8 w-full ">
        <h1 className="font-bold text-2xl text-purple-900">Dashboard</h1>
        <p className="text-purple-700">Welcome to your dashboard.</p>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {cardsData.map((card, index) => (
            <div
              key={index}
              className="w-full sm:w-[45%] lg:w-[22%] bg-blue-300 rounded-xl p-4 mr-4 "
            >
              <p>{card.title}</p>
              <h2 className="font-bold text-lg">{card.value}</h2>
              <p>{card.des}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-6 mt-6">
          {/* Line Chart */}
          <div className="w-full lg:w-[65%] h-[250px] bg-amber-400 pt-2 rounded-lg mr-4">
            <h1 className="pl-4 pt-2">Earning Statistics</h1>
            <div className="h-[1px] mt-1 bg-gray-400"></div>
            <div className="h-[200px] px-4 pt-2">
              <LineChart />
            </div>
          </div>

          {/* Donut Chart */}
          <div className="w-full lg:w-[35%] h-[250px] bg-blue-300 rounded-lg mr-8">
            <h1 className="pl-4 pt-2">Traffic</h1>
            <div className="h-[1px] mt-1 bg-gray-400"></div>
            <div className="flex justify-center items-center h-[200px]">
              <div className="w-[100px] h-[100px]">
                <DountChart />
              </div>
            </div>
          </div>
        </div>

        {/* Three Columns Section */}
        <div className="flex flex-col xl:flex-row justify-between gap-6 mt-16">
          {/* Popular Instructors */}
          <div className="flex-1 bg-amber-500 rounded-lg p-4 mr-4">
            <div className="flex justify-between items-center mb-2">
              <h1 className="font-bold">Popular Instructor</h1>
              <div>
                <h3 className="text-blue-600 cursor-pointer">View All</h3>
                <div className="bg-blue-600 h-[2px] w-[60px]"></div>
              </div>
            </div>
            <div className="h-[1px] mb-2 bg-gray-400"></div>
            <div className="flex flex-col gap-4">
              {names.map((name, index) => (
                <div key={index}>
                  <div className="flex gap-3 items-start">
                    <img src="" alt="image" className="w-16 h-16 rounded-full" />
                    <div className="flex flex-col">
                      <h1 className="font-semibold">{name}</h1>
                      <div className="flex flex-wrap gap-2 text-gray-600 mt-2 text-sm">
                        <p className="flex items-center gap-1">
                          <MessageSquareText size={16} /> 3545 Reviews
                        </p>
                        <p className="flex items-center gap-1">
                          <User size={16} /> 692 Students
                        </p>
                        <p className="flex items-center gap-1">
                          <Play size={16} /> 15 Courses
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[1px] mt-2 bg-gray-400 w-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Courses */}
          <div className="flex-1 bg-amber-500 rounded-lg p-4 mr-4">
            <div className="flex justify-between items-center mb-2">
              <h1 className="font-bold">Popular Courses</h1>
              <div>
                <h3 className="text-blue-600 cursor-pointer">View All</h3>
                <div className="bg-blue-600 h-[2px] w-[60px]"></div>
              </div>
            </div>
            <div className="h-[1px] mb-2 bg-gray-400"></div>
            <div className="flex flex-col gap-4">
              {courseDetail.map((course, index) => (
                <div key={index}>
                  <div className="flex gap-4 items-start">
                    <img
                      src=""
                      alt="Instructor"
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h5 className="text-lg font-semibold mb-1">
                        {course.title}
                      </h5>
                      <div className="flex flex-wrap gap-2 text-sm text-gray-700">
                        <p>{course.des}</p>
                        <p className="flex items-center gap-1">
                          <NotebookText size={16} /> 6 lessons
                        </p>
                        <p className="flex items-center gap-1">
                          <Clock size={16} /> 3h 55m
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="h-[1px] mt-2 bg-gray-400 w-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="flex-1 bg-amber-500 rounded-lg p-4 mr-4">
            <h1 className="font-bold mb-2">Notifications</h1>
            <div className="h-[1px] mb-2 bg-gray-400"></div>
            <div className="flex flex-col gap-2">
              {notifications.map((item, index) => (
                <div key={index}>
                  <h4 className="font-bold text-lg">{item}</h4>
                  <p className="text-gray-700">1 Hour Ago</p>
                  <div className="h-[1px] mt-1 bg-gray-400"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default RightSidebar;
