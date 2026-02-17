app.controller("registrationController", function ($scope, userService, $location) {
  citieslist = ["Rajkot", "Surat", "Gir Somnath", "Indor"]
  $scope.cities = citieslist;
  $scope.unselectedcities = citieslist
  $scope.selectedcities = []
  $scope.selectCity = function (city) {
    if ($scope.selectedcities.indexOf(city) === -1) {
      $scope.selectedcities.push(city);
      var index = $scope.unselectedcities.indexOf(city);
      if (index > -1) {
        $scope.unselectedcities.splice(index, 1);
      }
    }
  }

  $scope.unselectedCity = function (city) {
    var index = $scope.selectedcities.indexOf(city);
    if (index > -1) {
      $scope.selectedcities.splice(index, 1);
      $scope.unselectedcities.push(city);
    }
  }

  $scope.register = function () {
    userService.setName($scope.name)
    userService.setEmail($scope.email)
    userService.setPassword($scope.password)
    userService.setInterestedCity($scope.selectedcities)
    userService.setBdate($scope.bdate)
    userService.setMobileno($scope.mnumber)
    userService.setGender($scope.gender)
    $location.path("/city")
    console.log(userService.user)
  }
})
