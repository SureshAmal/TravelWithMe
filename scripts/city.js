app.controller("cityController", function ($scope, userService) {
  $scope.name = userService.user.name;
  $scope.email = userService.user.email;
  $scope.phoneno = userService.user.mobileno;
  $scope.selectedCity = userService.user.interestedcity;
  $scope.gender = userService.user.gender;
  $scope.date = userService.user.bdate;
})
