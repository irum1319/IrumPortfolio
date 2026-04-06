class ContactsController < ApplicationController
  def create
    @contact = Contact.new(contact_params)

    if @contact.save
      redirect_to root_path(anchor: "contact"), notice: "Message sent successfully!"
    else
      redirect_to root_path(anchor: "contact"), alert: "Please fill in all fields correctly."
    end
  end

  private

  def contact_params
    params.require(:contact).permit(:name, :email, :message)
  end
end
