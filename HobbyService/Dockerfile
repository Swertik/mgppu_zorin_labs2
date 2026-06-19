FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["HobbyService/HobbyService.csproj", "HobbyService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "HobbyService/HobbyService.csproj"
COPY . .
WORKDIR "/src/HobbyService"
RUN dotnet build "HobbyService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "HobbyService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "HobbyService.dll"]
