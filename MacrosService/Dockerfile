FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["MacrosService/MacrosService.csproj", "MacrosService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "MacrosService/MacrosService.csproj"
COPY . .
WORKDIR "/src/MacrosService"
RUN dotnet build "MacrosService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "MacrosService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "MacrosService.dll"]
