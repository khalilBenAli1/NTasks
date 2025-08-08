import 'dotenv/config';
import * as restify from 'restify';
import { CloudAdapter, ConfigurationServiceClientCredentialFactory, createBotFrameworkAuthenticationFromConfiguration, TurnContext } from 'botbuilder';

const server = restify.createServer();
server.use(restify.plugins.bodyParser());
server.listen(process.env.PORT || 3978, () => console.log(`Bot up on :${process.env.PORT || 3978}`));

const credentialsFactory = new ConfigurationServiceClientCredentialFactory({
  MicrosoftAppId: process.env.MICROSOFT_APP_ID,
  MicrosoftAppPassword: process.env.MICROSOFT_APP_PASSWORD
});
const auth = createBotFrameworkAuthenticationFromConfiguration(null as any, credentialsFactory);
const adapter = new CloudAdapter(auth);

adapter.onTurnError = async (context, error) => {
  console.error(error);
  await context.sendActivity('Oops, something broke.');
};

server.post('/api/messages', async (req, res) => {
  await adapter.process(req, res, async (context: TurnContext) => {
    if (context.activity.type === 'message') {
      await context.sendActivity('NTasks bot is online. Use me after meetings to map projects and push tasks.');
    }
  });
});
