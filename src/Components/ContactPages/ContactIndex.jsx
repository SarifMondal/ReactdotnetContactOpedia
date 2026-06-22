import { useState } from "react";
import FavoriteContacts from "../favoritecontact";

function ContactIndex() {
    const [contactList, setContactList] = useState([
        {
            id: 1,
            name: "Sarif Mondal",
            phone: "9876543210",
            email: "sarif@example.com",
            isFavourite: true
        },
        {
            id: 2,
            name: "John Smith",
            phone: "9123456780",
            email: "john@example.com",
            isFavourite: false
        },
        {
            id: 3,
            name: "Alice Johnson",
            phone: "9988776655",
            email: "alice@example.com",
            isFavourite: true
        },
        {
            id: 4,
            name: "Bob Wilson",
            phone: "9871234567",
            email: "bob@example.com",
            isFavourite: false
        }
    ])
    return (
        <div className="container styles={{minHeight: '85vh'}}">

            <div className=" py-3">
                <div className="row py-2">
                    <div className="col-6">
                        ADD CONTACT
                    </div>
                    <div className="col-6">
                        REMOVE  CONTACT
                    </div>

                </div>
                <div className="py-2">
                    <div className="col-12">
                        Form to add New Contact
                    </div>

                </div>
                <div className="py-2">
                    <div className="col-12">
                        <FavoriteContacts contacts={contactList.filter((u) => u.isFavourite === true)} />
                    </div>

                </div>
                <div className="py-2">
                    <div className="col-12">
                        GENERAL CONTACT
                    </div>

                </div>
            </div>

        </div>
    );
}

export default ContactIndex;