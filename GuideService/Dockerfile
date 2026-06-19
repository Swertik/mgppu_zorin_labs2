FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["GuideService/GuideService.csproj", "GuideService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "GuideService/GuideService.csproj"
COPY . .
WORKDIR "/src/GuideService"
RUN dotnet build "GuideService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "GuideService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "GuideService.dll"]
