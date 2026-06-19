namespace SharedLibrary.Contracts;

public record CalendarEventCreated
{
    public Guid UserId { get; init; }
    public string SourceService { get; init; } = string.Empty; // "Finance", "Hobby", "Habit", "Goal"
    public Guid SourceId { get; init; } // ID of the entity in the source service
    public DateTime EventDate { get; init; }
    public TimeSpan? TimeStart { get; init; }
    public TimeSpan? TimeEnd { get; init; }
    public string Title { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public string Color { get; init; } = "#000000";
}

public record CalendarEventUpdated
{
    public Guid UserId { get; init; }
    public string SourceService { get; init; } = string.Empty;
    public Guid SourceId { get; init; }
    public DateTime EventDate { get; init; }
    public TimeSpan? TimeStart { get; init; }
    public TimeSpan? TimeEnd { get; init; }
    public string Title { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public string Color { get; init; } = string.Empty;
}

public record CalendarEventDeleted
{
    public Guid UserId { get; init; }
    public string SourceService { get; init; } = string.Empty;
    public Guid SourceId { get; init; }
}
