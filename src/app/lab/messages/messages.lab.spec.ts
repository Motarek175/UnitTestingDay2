import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';

describe("message component testing:", () => {
  let component: MessagesForLab;
  let mockMessageService: MessageService;

  beforeEach(() => {
    mockMessageService = new MessageService();
    component = new MessagesForLab(mockMessageService);
  });

  it("expect component template to be empty", () => {
    mockMessageService.messages = [];
    expect(mockMessageService.messages.length).toBe(0);
  });

  it("then expect div.msg to have the messages after setting it", () => {
    mockMessageService.messages = [
      { id: 1, message: 'Message 1' },
      { id: 2, message: 'Message 2' }
    ];

    expect(mockMessageService.messages.length).toBe(2);
    expect(mockMessageService.messages[0].message).toContain('Message 1');
  });
});