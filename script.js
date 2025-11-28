var app = angular.module("myApp", []);

app.controller("myCtrl", function($scope){
    $scope.name = "";   // Two-way binding for input
    $scope.count = 0;   // Counter initialized to 0
});
