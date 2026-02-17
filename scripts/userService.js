app.service("userService", function () {
  this.user = {
    name: "",
    email: "",
    password: "",
    interestedcity: [],
    bdate: "",
    mobileno: 0,
    gender: "male"
  }

  this.setName = function (name) {
    this.user.name = name;
  }

  this.setEmail = function (email) {
    this.user.email = email;
  }

  this.setPassword = function (password) {
    this.user.password = password;
  }

  this.setInterestedCity = function (cities) {
    this.user.interestedcity = cities;
  }

  this.setBdate = function (date) {
    this.user.bdate = date;
  }

  this.setMobileno = function (no) {
    this.user.mobileno = no;
  }

  this.setGender = function (gender) {
    this.user.gender = gender;
  }
})
