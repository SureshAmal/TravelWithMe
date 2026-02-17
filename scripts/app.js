const app = angular.module("myapp", ["ngRoute"]);

app.config(function ($routeProvider, $locationProvider) {
  $locationProvider.html5Mode(true);
  $routeProvider
    .when("/", { templateUrl: 'heropage.html' })
    .when("/login", { templateUrl: 'pages/loginpage.html', controller: "loginController" })
    .when("/registration", { templateUrl: 'pages/registration.html', controller: "registrationController" })
    .when("/city", { templateUrl: 'pages/city.html', controller: "cityController" })
    .otherwise({ redirectTo: "/" })
})


app.controller("loginController", function ($scope) {
  $scope.login_firstname = "Suresh"
  $scope.login_pass = "jas"

  $scope.count_login_first_name = [0, 0, 0]; // [copy, paste, cut]
  $scope.count_login_pass = [0, 0, 0];       // [copy, paste, cut]


  $scope.login_firstname_copy = function () {
    $scope.count_login_first_name[0]++;
    console.log("Email Copy Count: " + $scope.count_login_first_name[0]);
  }
  $scope.login_firstname_paste = function () {
    $scope.count_login_first_name[1]++;
    console.log("Email Paste Count: " + $scope.count_login_first_name[1]);
  }
  $scope.login_firstname_cut = function () {
    $scope.count_login_first_name[2]++;
    console.log("Email Cut Count: " + $scope.count_login_first_name[2]);
  }

  $scope.login_pass_copy = function () {
    $scope.count_login_pass[0]++;
    console.log("Password Copy Count: " + $scope.count_login_pass[0]);
  }
  $scope.login_pass_paste = function () {
    $scope.count_login_pass[1]++;
    console.log("Password Paste Count: " + $scope.count_login_pass[1]);
  }
  $scope.login_pass_cut = function () {
    $scope.count_login_pass[2]++;
    console.log("Password Cut Count: " + $scope.count_login_pass[2]);
  }


})
