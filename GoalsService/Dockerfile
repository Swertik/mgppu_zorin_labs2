FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["GoalsService/GoalsService.csproj", "GoalsService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "GoalsService/GoalsService.csproj"
COPY . .
WORKDIR "/src/GoalsService"
RUN dotnet build "GoalsService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "GoalsService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "GoalsService.dll"]
