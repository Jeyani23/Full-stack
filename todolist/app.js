var myApp = angular.module("taskApp", []);

myApp.controller("TaskController", function($scope) {

  // Task Array
  $scope.taskList = [
    { name: "Study Data Structures", done: false },
    { name: "Complete Web Lab", done: false },
    { name: "Prepare Seminar PPT", done: false }
  ];

  $scope.taskInput = "";
  $scope.taskStatus = {};

  // Add Task
  $scope.createTask = function() {
    if ($scope.taskInput && $scope.taskInput.trim() !== "") {

      var newTask = {
        name: $scope.taskInput,
        done: false
      };

      $scope.taskList.push(newTask);
      $scope.taskInput = "";
    }
  };

  // Remove Task
  $scope.removeTask = function(position) {
    $scope.taskList.splice(position, 1);
  };

  // Count Pending Tasks
  $scope.getPendingCount = function() {

    var pending = 0;

    for (var i = 0; i < $scope.taskList.length; i++) {
      if (!$scope.taskList[i].done) {
        pending++;
      }
    }

    return pending;
  };

  // Apply Filter
  $scope.applyFilter = function(type) {

    if (type === "pending") {
      $scope.taskStatus = { done: false };
    }
    else if (type === "done") {
      $scope.taskStatus = { done: true };
    }
    else {
      $scope.taskStatus = {};
    }

  };

});