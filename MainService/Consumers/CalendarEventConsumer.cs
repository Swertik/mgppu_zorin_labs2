using MassTransit;
using SharedLibrary.Events;
using MainService.Data;
using MainService.Models;

namespace MainService.Consumers;

public class CalendarEventCreatedConsumer : IConsumer<CalendarEventCreated>
{
    private readonly MainDbContext _dbContext;

    public CalendarEventCreatedConsumer(MainDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task Consume(ConsumeContext<CalendarEventCreated> context)
    {
        var message = context.Message;

        var existingEvent = _dbContext.MainEvents.FirstOrDefault(e => e.SourceService == message.Type && e.SourceId == message.EventId);

        if (existingEvent == null)
        {
            var newEvent = new MainEvent
            {
                Id = Guid.NewGuid(),
                UserId = message.UserId,
                Date = message.EventDate,
                TimeStart = null,
                TimeEnd = null,
                Name = message.Title,
                Description = message.Description,
                Color = message.Type == "finance" ? "#10b981" : "#8b5cf6",
                SourceService = message.Type,
                SourceId = message.EventId
            };

            _dbContext.MainEvents.Add(newEvent);
            await _dbContext.SaveChangesAsync();
        }
    }
}
