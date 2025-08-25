// A simple secret token for validating the webhook sender.
// In a real application, this should be stored securely in an environment variable.
const SECRET_TOKEN = 'your-super-secret-token';

function handleWebhook(req, res) {
  const providedToken = req.headers['x-secret-token'];

  if (!providedToken || providedToken !== SECRET_TOKEN) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  // The data sent by the AI service
  const payload = req.body;

  console.log('Received data from AI webhook:', payload);

  // Here you would add the logic to process the data,
  // for example, trigger an action based on the AI's output.

  res.status(200).json({ message: 'Webhook received successfully' });
}

module.exports = {
  handleWebhook,
};
