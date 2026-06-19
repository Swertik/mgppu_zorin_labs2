FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["HabitsService/HabitsService.csproj", "HabitsService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "HabitsService/HabitsService.csproj"
COPY . .
WORKDIR "/src/HabitsService"
RUN dotnet build "HabitsService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "HabitsService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "HabitsService.dll"]
