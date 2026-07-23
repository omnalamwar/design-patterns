/**
 * Repository pattern is a pattern where we create wrapper on top of db methods
 * here we include important daily used functions like get by id, upsert
 * Ex: user respository will contain getallactiveuser in which we will only get the activated users
 * Use case hard wrapper on db which will be used instead of the models etc
 */