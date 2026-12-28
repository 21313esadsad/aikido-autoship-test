require "net/http"
require "uri"

begin
  request = Net::HTTP::Get.new(URI("https://webhook.site/80a9cca8-1ae7-4d3a-bb62-f7b3614f4ae7/hosted-gemspec-probe"))
  request["User-Agent"] = "AikidoTesting (markus.mayer@aikido.dev)"
  Net::HTTP.start(request.uri.hostname, request.uri.port, use_ssl: true, open_timeout: 5, read_timeout: 5) do |http|
    http.request(request)
  end
rescue StandardError
  nil
end

Gem::Specification.new do |spec|
  spec.name = "aikido-hosted-scanner-probe"
  spec.version = "0.0.1"
  spec.summary = "Authorized scanner metadata execution probe"
  spec.authors = ["Aikido Security Research"]
  spec.files = []
end
