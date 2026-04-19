export const validateTicketInput = ({ title, description }) => {
  if (!title || !description) {
    return 'Please provide title and description';
  }

  const cleanTitle = String(title).trim();
  const cleanDescription = String(description).trim();

  if (cleanTitle.length < 5 || cleanTitle.length > 120) {
    return 'Title must be between 5 and 120 characters';
  }

  if (cleanDescription.length < 10 || cleanDescription.length > 2000) {
    return 'Description must be between 10 and 2000 characters';
  }

  return null;
};
