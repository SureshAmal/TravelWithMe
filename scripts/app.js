const app = angular.module("myapp", ["ngRoute"]);

app.config(function ($routeProvider) {
  $routeProvider
    .when("/", { templateUrl: '../homepage.html' })
    .when("/login", { templateUrl: '../pages/loginpage.html' })
    .when("/registration", { templateUrl: '../pages/registration.html' })
    .otherwise({ redirectTo: "/" })
})
