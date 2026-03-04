import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type ServiceType = {
    #endOfLeaseCleaning;
    #carpetCleaning;
    #windowCleaning;
    #ovenCleaning;
    #moveInCleaning;
  };

  type PropertySize = {
    #studio;
    #oneBed;
    #twoBed;
    #threeBed;
    #fourPlusBed;
  };

  type Enquiry = {
    customerName : Text;
    email : Text;
    phone : Text;
    serviceType : ServiceType;
    propertyAddress : Text;
    propertySize : PropertySize;
    preferredDate : Time.Time;
    message : Text;
    timestamp : Time.Time;
  };

  module Enquiry {
    public func compare(enquiry1 : Enquiry, enquiry2 : Enquiry) : Order.Order {
      Int.compare(enquiry1.timestamp, enquiry2.timestamp);
    };
  };

  let enquiries = List.empty<Enquiry>();

  public shared ({ caller }) func submitEnquiry(
    customerName : Text,
    email : Text,
    phone : Text,
    serviceType : ServiceType,
    propertyAddress : Text,
    propertySize : PropertySize,
    preferredDate : Time.Time,
    message : Text,
  ) : async () {
    let enquiry : Enquiry = {
      customerName;
      email;
      phone;
      serviceType;
      propertyAddress;
      propertySize;
      preferredDate;
      message;
      timestamp = Time.now();
    };
    enquiries.add(enquiry);
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.toArray().sort();
  };
};
