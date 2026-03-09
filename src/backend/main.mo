import List "mo:core/List";
import Order "mo:core/Order";

actor {
  type ContactInquiry = {
    name : Text;
    phoneNumber : Text;
    message : Text;
  };

  module ContactInquiry {
    public func compare(inquiry1 : ContactInquiry, inquiry2 : ContactInquiry) : Order.Order {
      Text.compare(inquiry1.name, inquiry2.name);
    };
  };

  let inquiries = List.empty<ContactInquiry>();

  public shared ({ caller }) func submitInquiry(name : Text, phoneNumber : Text, message : Text) : async () {
    let newInquiry : ContactInquiry = {
      name;
      phoneNumber;
      message;
    };
    inquiries.add(newInquiry);
  };

  public query ({ caller }) func getAllInquiries() : async [ContactInquiry] {
    inquiries.toArray().sort();
  };
};
