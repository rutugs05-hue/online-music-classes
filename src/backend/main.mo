import Map "mo:core/Map";
import List "mo:core/List";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type DayOfWeek = { #monday; #tuesday; #wednesday; #thursday; #friday; #saturday; #sunday };
  type SkillLevel = { #beginner; #intermediate; #advanced };

  public type StudentProfile = {
    name : Text;
    email : Text;
    instrumentInterest : Text;
    skillLevel : SkillLevel;
  };

  public type MusicClass = {
    id : Text;
    title : Text;
    instructorName : Text;
    instrumentType : Text;
    skillLevel : SkillLevel;
    dayOfWeek : DayOfWeek;
    time : Text;
    duration : Nat; // in minutes
    maxCapacity : Nat;
    description : Text;
  };

  module MusicClass {
    public func compare(class1 : MusicClass, class2 : MusicClass) : Order.Order {
      Text.compare(class1.id, class2.id);
    };
  };

  module StudentProfile {
    public func compare(profile1 : StudentProfile, profile2 : StudentProfile) : Order.Order {
      Text.compare(profile1.name, profile2.name);
    };
  };

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Storage structures
  let studentProfiles = Map.empty<Principal, StudentProfile>();
  let musicClasses = Map.empty<Text, MusicClass>();
  let classEnrollments = Map.empty<Text, List.List<Principal>>(); // classId -> list of student principals
  let studentEnrollments = Map.empty<Principal, List.List<Text>>(); // student principal -> list of classIds

  // Student Profile Management

  public query ({ caller }) func getCallerUserProfile() : async ?StudentProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their profiles");
    };
    studentProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?StudentProfile {
    if (caller != user and not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    studentProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : StudentProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    studentProfiles.add(caller, profile);
  };

  public query ({ caller }) func getAllStudents() : async [StudentProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all students");
    };
    studentProfiles.values().toArray().sort();
  };

  // Music Class Management (Admin Only)

  public shared ({ caller }) func createClass(classData : MusicClass) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create classes");
    };

    if (musicClasses.containsKey(classData.id)) {
      Runtime.trap("Class with this ID already exists");
    };

    musicClasses.add(classData.id, classData);
    classEnrollments.add(classData.id, List.empty<Principal>());
  };

  public shared ({ caller }) func updateClass(classData : MusicClass) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update classes");
    };

    switch (musicClasses.get(classData.id)) {
      case (null) { Runtime.trap("Class not found") };
      case (?_) {
        musicClasses.add(classData.id, classData);
      };
    };
  };

  public shared ({ caller }) func deleteClass(classId : Text) : async Bool {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete classes");
    };

    switch (musicClasses.get(classId)) {
      case (null) { Runtime.trap("Class not found") };
      case (?_) {
        musicClasses.remove(classId);
        classEnrollments.remove(classId);
        true;
      };
    };
  };

  public query ({ caller }) func getAllClasses() : async [MusicClass] {
    musicClasses.values().toArray().sort();
  };

  // Enrollment Management

  public shared ({ caller }) func enrollInClass(classId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only students can enroll");
    };

    let student = switch (studentProfiles.get(caller)) {
      case (null) { Runtime.trap("Student profile not found") };
      case (?profile) { profile };
    };

    let musicClass = switch (musicClasses.get(classId)) {
      case (null) { Runtime.trap("Class not found") };
      case (?cls) { cls };
    };

    // Check skill level match
    if (musicClass.skillLevel != student.skillLevel) {
      Runtime.trap("Class skill level does not match student skill level");
    };

    // Check max capacity
    let enrolledStudents = switch (classEnrollments.get(classId)) {
      case (null) { List.empty<Principal>() };
      case (?list) { list };
    };

    if (enrolledStudents.size() >= musicClass.maxCapacity) {
      Runtime.trap("Class is at full capacity");
    };

    // Check if already enrolled
    if (enrolledStudents.values().any(func(p) { p == caller })) {
      Runtime.trap("Already enrolled in this class");
    };

    // Add student to class enrollment
    enrolledStudents.add(caller);
    classEnrollments.add(classId, enrolledStudents);

    // Add class to student enrollment
    let studentClasses = switch (studentEnrollments.get(caller)) {
      case (null) { List.empty<Text>() };
      case (?list) { list };
    };
    studentClasses.add(classId);
    studentEnrollments.add(caller, studentClasses);
  };

  public shared ({ caller }) func unenrollFromClass(classId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only students can unenroll");
    };

    switch (classEnrollments.get(classId)) {
      case (null) { Runtime.trap("Class not found") };
      case (?enrolledStudents) {
        // Remove student from class enrollment
        let updatedStudents = enrolledStudents.filter(func(p) { p != caller });
        classEnrollments.add(classId, updatedStudents);

        // Remove class from student enrollment
        switch (studentEnrollments.get(caller)) {
          case (null) { Runtime.trap("Enrollment not found") };
          case (?studentClasses) {
            let updatedClasses = studentClasses.filter(func(id) { id != classId });
            studentEnrollments.add(caller, updatedClasses);
          };
        };
      };
    };
  };

  public query ({ caller }) func getStudentEnrollments() : async [MusicClass] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only students can view enrollments");
    };

    let classIds = switch (studentEnrollments.get(caller)) {
      case (null) { List.empty<Text>() };
      case (?ids) { ids };
    };

    // Convert List to Array and map to MusicClass
    let classIdsArray = classIds.toArray();
    let classesArray = classIdsArray.map(func(id) { musicClasses.get(id) });
    let filteredClasses = classesArray.filter(func(classOpt) { classOpt != null });
    filteredClasses.map(func(classOpt) { switch (classOpt) { case (?cls) { cls }; case (null) { Runtime.trap("Unexpected null") } } });
  };
};
