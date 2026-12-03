---
layout: page
title: Student Projects
permalink: /proposals/
description: Research and applied projects available for students.
nav: true
nav_order: 4
---

If you are interested in one of these projects, write to me at [enrico.martini@univr.it](mailto:enrico.martini@univr.it).

## Research projects

### Egocentric human pose estimation with smart glasses

The goal is to reconstruct the motion of the person wearing the glasses using all the available sensors. The project is a collaboration with an industrial partner that has provided its new smart-glasses prototypes, not yet on the market. You will learn to combine images, motion data, and biomechanical constraints to estimate the body pose, even when the body is not fully visible. You will develop and evaluate an algorithm suitable for robotic, industrial, or healthcare applications.

### Human motion dynamics

The goal is to study how to estimate joint forces and moments from a person's motion, using the right mix of deep learning techniques and mathematical optimization. You will learn to use biomechanical models and tools such as OpenSim, to process motion data, and to compare the estimates with real measurements. You will be able to develop AI models that learn not only how a person moves, but also which forces drive that motion. You will learn some modern deep learning methods and compare different training strategies. Finally, you will assess the reliability of the technology and identify the situations where it can be used, for example when deploying your new algorithms on exoskeletons or transferring them to humanoid robots.

### Human pose estimation from Wi-Fi

You will study how to reconstruct a person's pose and motion from Wi-Fi signals, without cameras. You will learn to process radio signals (CSI) and to train AI models that estimate the body pose, starting from methods in the literature and public datasets such as MM-Fi. Using low-cost ESP32 boards and open-source tools, you will also collect data in the lab to test how well these models work on inexpensive hardware. You will evaluate accuracy and robustness, together with the advantages of Wi-Fi when visibility is poor, there are obstacles, or more privacy is needed.

### Human pose estimation from wearable inertial sensors (IMUs)

You will study how to reconstruct a person's pose and motion using small inertial sensors (IMUs) attached to the body, without cameras. You will learn to process accelerometer and gyroscope data and compare the main methods in the literature, from optimization-based to deep learning models, on public datasets and on lab recordings. You will evaluate accuracy, robustness, and computational cost as the number of sensors and their placement on the body change, to find the best trade-off between precision and ease of use. Finally, you will identify the configurations best suited to real-world applications, such as worker monitoring, rehabilitation, or the control of exoskeletons and robots.

## Applied projects with a start-up: construction site safety

### Hazard detection with onboard sensors

You will use the sensors installed on construction machinery, such as the GPS at the tip of a crane, front and rear cameras, LiDAR, and motion sensors. You will learn to combine this information to reconstruct what is happening around the vehicle and to recognize people, obstacles, and hazardous areas. You will develop a prototype that detects risky situations and warns the operator in real time.

### Robust AI for hazard detection in construction site conditions with NVIDIA Isaac Sim

You will build a virtual construction site in NVIDIA Isaac Sim, with moving workers and machinery, and set up cameras and sensors. You will reproduce critical conditions such as dust, poor lighting, bad weather, and obstacles, as well as near-miss situations that are hard to observe in reality. You will generate pre-annotated synthetic datasets and use them to stress-test the existing collision prediction system. Finally, you will compare the simulation with real data to make the system more reliable on site.

## Applied projects with a start-up: digital construction

### Automatic generation of the work breakdown structure of a construction project

Before a construction site opens, a technician reads the entire project (drawings, 3D model, reports, bill of works with the related costs) and manually breaks it down into parts, elements, and work items. The result is a tree structure called the WBS (work breakdown structure), on which schedules, costs, and progress tracking are based. You will learn to extract this information automatically from the documents, first with simple rules and keywords, then with LLMs. You will develop a prototype that proposes the WBS and flags missing or duplicate parts, leaving the final review to the technician. Finally, you will compare the result with the one produced manually by an expert.

### Automatic linking of work activities and costs

On a construction site, the schedule lists the activities to be carried out and the bill of quantities lists the cost items. To know how much each activity is worth, and therefore how much can be invoiced as the work progresses, today the cost items are linked to the activities manually in Excel. You will learn to turn this procedure into rules and compare different linking techniques: explicit rules, matching of descriptions, and language models such as ChatGPT. You will develop a prototype that proposes the links, checks that the totals add up, and flags errors such as unassigned costs or activities without a cost. Finally, you will evaluate the proposals by comparing them with the work of an expert.

### From building regulations to the 3D model

Anyone designing a building must comply with codes and regulations that specify, for example, minimum distances, heights, and thicknesses. You will develop a system that reads these documents, extracts the values to comply with, and uses them to automatically generate a first 3D model in Revit. You will learn to use LLMs reliably: for each value, the system must state where in the document it was taken from and, when a value is missing, it must say so instead of making it up. Before the model is generated, a technician will check the values. Finally, you will measure how accurate the extracted values are by comparing them with those obtained manually.
