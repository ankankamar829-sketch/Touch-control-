cmake_minimum_required(VERSION 3.18)
project(TouchSize CXX)
add_library(touchsize SHARED main.cpp)
target_link_libraries(touchsize log)
